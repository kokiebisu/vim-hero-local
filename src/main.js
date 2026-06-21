import { EditorView } from "@codemirror/view";
import { EditorState } from "@codemirror/state";
import { indentUnit } from "@codemirror/language";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";
import { vim } from "@replit/codemirror-vim";
import { lessons } from "./lessons/data.js";

const STORAGE_KEY = "vim-hero-local:completed";

function loadCompleted() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY)) || []);
  } catch {
    return new Set();
  }
}

function saveCompleted(set) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
}

const completed = loadCompleted();
let currentIndex = lessons.findIndex((l) => !completed.has(l.id));
if (currentIndex === -1) currentIndex = 0;

let view;

function normalize(text) {
  return text.replace(/\s+$/g, "").split("\n").map((l) => l.replace(/\s+$/g, "")).join("\n");
}

function buildEditor(lesson) {
  if (view) view.destroy();

  const state = EditorState.create({
    doc: lesson.start,
    extensions: [
      vim(),
      javascript(),
      oneDark,
      EditorView.lineWrapping,
      indentUnit.of("  "),
    ],
  });

  view = new EditorView({
    state,
    parent: document.getElementById("editor"),
  });
  view.focus();
}

function renderLessonList() {
  const list = document.getElementById("lesson-list");
  list.innerHTML = "";
  lessons.forEach((lesson, i) => {
    const li = document.createElement("li");
    li.textContent = lesson.title;
    li.className = "lesson-item";
    if (completed.has(lesson.id)) li.classList.add("completed");
    if (i === currentIndex) li.classList.add("active");
    li.addEventListener("click", () => selectLesson(i));
    list.appendChild(li);
  });
}

function selectLesson(index) {
  currentIndex = index;
  const lesson = lessons[index];
  document.getElementById("lesson-title").textContent = lesson.title;
  document.getElementById("lesson-instructions").textContent = lesson.instructions;
  document.getElementById("lesson-hint").textContent = lesson.hint;
  document.getElementById("status").textContent = "";
  document.getElementById("status").className = "";
  buildEditor(lesson);
  renderLessonList();
}

function checkLesson() {
  const lesson = lessons[currentIndex];
  const current = normalize(view.state.doc.toString());
  const target = normalize(lesson.target);
  const status = document.getElementById("status");

  if (current === target) {
    completed.add(lesson.id);
    saveCompleted(completed);
    status.textContent = "Correct! Moving to next lesson...";
    status.className = "status-ok";
    renderLessonList();
    setTimeout(() => {
      const next = currentIndex + 1 < lessons.length ? currentIndex + 1 : currentIndex;
      selectLesson(next);
    }, 700);
  } else {
    status.textContent = "Not quite yet — keep trying.";
    status.className = "status-fail";
  }
}

function resetLesson() {
  buildEditor(lessons[currentIndex]);
  document.getElementById("status").textContent = "";
  document.getElementById("status").className = "";
}

document.getElementById("check-btn").addEventListener("click", checkLesson);
document.getElementById("reset-btn").addEventListener("click", resetLesson);

renderLessonList();
selectLesson(currentIndex);
