import { EditorView, drawSelection } from "@codemirror/view";
import { EditorState } from "@codemirror/state";
import { indentUnit } from "@codemirror/language";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";
import { vim } from "@replit/codemirror-vim";
import { history } from "@codemirror/commands";
import { lessons } from "./lessons/data.js";

const STORAGE_KEY = "vim-hero-local:completed";
const POSITION_KEY = "vim-hero-local:position";
const IGNORED_KEYS = new Set(["Control", "Shift", "Alt", "Meta"]);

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

function savePosition(lessonIndex, stepIndex) {
  localStorage.setItem(
    POSITION_KEY,
    JSON.stringify({ lessonIndex, stepIndex }),
  );
}

function loadPosition(completed) {
  try {
    const saved = JSON.parse(localStorage.getItem(POSITION_KEY));
    if (saved && typeof saved.lessonIndex === "number") {
      return {
        lessonIndex: saved.lessonIndex,
        stepIndex: saved.stepIndex ?? 0,
      };
    }
  } catch {}
  const lessonIndex = lessons.findIndex((l) => !completed.has(l.id));
  return { lessonIndex: lessonIndex === -1 ? 0 : lessonIndex, stepIndex: 0 };
}

const completed = loadCompleted();
const savedPos = loadPosition(completed);
let currentIndex = savedPos.lessonIndex;
let currentStepIndex = savedPos.stepIndex;

let view;
let keystrokeCount = 0;

function normalize(text) {
  return text
    .replace(/\s+$/g, "")
    .split("\n")
    .map((l) => l.replace(/\s+$/g, ""))
    .join("\n");
}

// `solution` is a comma-separated canonical command list, e.g. "l, h, x" or
// ":%s/foo/bar/g". This estimates the minimal physical keystrokes an expert
// would use, for post-solve efficiency feedback only — never shown up front.
function estimateOptimalKeystrokes(solution) {
  return solution
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .reduce((total, part) => {
      if (/^ctrl-/i.test(part) || /^esc$/i.test(part)) return total + 1;
      const extra = part.startsWith(":") || part.startsWith("/") ? 1 : 0; // Enter to execute
      return total + part.length + extra;
    }, 0);
}

function buildEditor(step) {
  if (view) view.destroy();
  keystrokeCount = 0;

  const state = EditorState.create({
    doc: step.start,
    extensions: [
      vim(),
      history(),
      drawSelection(),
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

  view.dom.addEventListener("keydown", (e) => {
    if (IGNORED_KEYS.has(e.key)) return;
    keystrokeCount++;
  });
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

function renderStep() {
  const lesson = lessons[currentIndex];
  const steps = lesson.steps;
  const step = steps[currentStepIndex];

  document.getElementById("lesson-title").textContent = lesson.title;
  document.getElementById("lesson-instructions").textContent =
    step.instructions;
  document.getElementById("lesson-hint").textContent = "";
  document.getElementById("step-progress").textContent =
    `Challenge ${currentStepIndex + 1} of ${steps.length}`;
  document.getElementById("status").textContent = "";
  document.getElementById("status").className = "";
  buildEditor(step);
}

function selectLesson(index) {
  currentIndex = index;
  currentStepIndex = 0;
  savePosition(currentIndex, currentStepIndex);
  renderStep();
  renderLessonList();
}

function checkLesson() {
  const lesson = lessons[currentIndex];
  const steps = lesson.steps;
  const step = steps[currentStepIndex];
  const current = normalize(view.state.doc.toString());
  const target = normalize(step.target);
  const status = document.getElementById("status");
  const feedback = document.getElementById("lesson-hint");

  if (current === target) {
    const optimal = estimateOptimalKeystrokes(step.solution);
    feedback.textContent =
      keystrokeCount <= optimal
        ? `Efficient! ${keystrokeCount} keystrokes (optimal ~${optimal}: ${step.solution})`
        : `Solved in ${keystrokeCount} keystrokes — optimal is ~${optimal}: ${step.solution}`;

    if (currentStepIndex + 1 < steps.length) {
      status.textContent = "Correct! Next challenge...";
      status.className = "status-ok";
      setTimeout(() => {
        currentStepIndex++;
        savePosition(currentIndex, currentStepIndex);
        renderStep();
        renderLessonList();
      }, 900);
    } else {
      completed.add(lesson.id);
      saveCompleted(completed);
      status.textContent = "Lesson complete! Moving to next chapter...";
      status.className = "status-ok";
      renderLessonList();
      setTimeout(() => {
        const next =
          currentIndex + 1 < lessons.length ? currentIndex + 1 : currentIndex;
        selectLesson(next);
      }, 900);
    }
  } else {
    status.textContent = "Not quite yet — keep trying.";
    status.className = "status-fail";
  }
}

function resetLesson() {
  const lesson = lessons[currentIndex];
  buildEditor(lesson.steps[currentStepIndex]);
  document.getElementById("status").textContent = "";
  document.getElementById("status").className = "";
  document.getElementById("lesson-hint").textContent = "";
}

document.getElementById("check-btn").addEventListener("click", checkLesson);
document.getElementById("reset-btn").addEventListener("click", resetLesson);

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.shiftKey && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    checkLesson();
  }
});

renderLessonList();
selectLesson(currentIndex);
