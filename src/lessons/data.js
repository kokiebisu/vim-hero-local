// Each lesson has a starting buffer with a "bug", instructions on which Vim
// commands to use, and a target buffer the editor content is compared against
// to detect completion. Whitespace at the very start/end is trimmed before
// comparing so trailing newlines don't cause false negatives.

export const lessons = [
  {
    id: "basic-motion",
    title: "1. Basic motion: h j k l",
    instructions:
      'Move the cursor with h (left), j (down), k (up), l (right) — no arrow keys. Delete the word "OOPS" on line 3 using x to remove each character, then fix the rest of this lesson the same way.',
    hint: "Commands: h j k l, x",
    start: `const greeting = "hello";
const name = "world";
const oops = "OOPS";
console.log(greeting, name);`,
    target: `const greeting = "hello";
const name = "world";
const oops = "";
console.log(greeting, name);`,
  },
  {
    id: "word-motion",
    title: "2. Word motion: w b e",
    instructions:
      'Use w to jump forward by word and b to jump backward. Delete the stray word "totally" using dw (you will meet dw properly in the next lesson, but try jumping to it with w first).',
    hint: "Commands: w, b, e, dw",
    start: `function add(a, b) {
  return a + totally b;
}`,
    target: `function add(a, b) {
  return a + b;
}`,
  },
  {
    id: "line-motion",
    title: "3. Line motion: 0 ^ $",
    instructions:
      "Use $ to jump to the end of a line and 0 to jump to the very start. Delete the trailing \";;\" at the end of line 2 by moving to end of line and using x twice (or x once if you land right before it).",
    hint: "Commands: 0, ^, $, x",
    start: `const a = 1;
const b = 2;;
const c = a + b;`,
    target: `const a = 1;
const b = 2;
const c = a + b;`,
  },
  {
    id: "file-motion",
    title: "4. File motion: gg G",
    instructions:
      'Use gg to jump to the first line of the file and G to jump to the last line. Delete the word "BROKEN" on the last line.',
    hint: "Commands: gg, G, dw",
    start: `// app entry point
function main() {
  return "ok";
}
BROKEN`,
    target: `// app entry point
function main() {
  return "ok";
}
`,
  },
  {
    id: "insert-mode",
    title: "5. Insert mode: i a I A o O",
    instructions:
      'Enter insert mode with i (before cursor), a (after cursor), I (start of line), A (end of line), o (new line below), O (new line above). Fix this code: add a missing semicolon at the end of line 1 with A, and insert the word "second " before "thing" on line 2 with i.',
    hint: "Commands: i, a, I, A, o, O, Esc",
    start: `const first = "thing"
const x = "thing";`,
    target: `const first = "thing";
const x = "second thing";`,
  },
  {
    id: "delete-operator",
    title: "6. Delete operator: x dd dw d$",
    instructions:
      "Delete an entire line with dd, delete to end of word with dw, delete to end of line with d$. There is a duplicate line below — delete one of the two identical `const y = 2;` lines using dd.",
    hint: "Commands: x, dd, dw, d$",
    start: `const x = 1;
const y = 2;
const y = 2;
const z = 3;`,
    target: `const x = 1;
const y = 2;
const z = 3;`,
  },
  {
    id: "change-operator",
    title: "7. Change operator: cw cc C",
    instructions:
      'Change replaces text and drops you into insert mode. Use cw to change the wrong variable name "lenght" to "length".',
    hint: "Commands: cw, cc, C",
    start: `function size(arr) {
  return arr.lenght;
}`,
    target: `function size(arr) {
  return arr.length;
}`,
  },
  {
    id: "yank-paste",
    title: "8. Yank & paste: yy p P",
    instructions:
      'We need a new line just like line 1, but for "z". With cursor on line 1, yank it with yy, paste a copy below with p, then change "x" to "z" on the new line with cw.',
    hint: "Commands: yy, p, P, cw",
    start: `const x = 1;
const y = 2;`,
    target: `const x = 1;
const z = 1;
const y = 2;`,
  },
  {
    id: "visual-mode",
    title: "9. Visual mode: v V",
    instructions:
      'Select text with v (character-wise) or V (line-wise), then act on the selection, e.g. d to delete. Select the word "DEBUG " (including trailing space) with v and delete it.',
    hint: "Commands: v, V, d, y",
    start: `function calc(x) {
  return DEBUG x * 2;
}`,
    target: `function calc(x) {
  return x * 2;
}`,
  },
  {
    id: "text-objects",
    title: "10. Text objects: diw daw di\" ci(",
    instructions:
      'Text objects let operators act on logical chunks. Use ci" to change the contents inside the quotes from "wrold" to "world".',
    hint: 'Commands: diw, daw, di", ci(, da(',
    start: `const message = "wrold";`,
    target: `const message = "world";`,
  },
  {
    id: "search",
    title: "11. Search: / n N",
    instructions:
      'Search forward with /pattern then Enter, repeat with n, reverse with N. Search for "TODO" and delete that whole line with dd once you land on it.',
    hint: "Commands: /pattern Enter, n, N, dd",
    start: `const config = {};
// TODO: remove this debug line
const ready = true;`,
    target: `const config = {};
const ready = true;`,
  },
  {
    id: "undo-repeat",
    title: "12. Undo & repeat: u Ctrl-r .",
    instructions:
      'Undo with u, redo with Ctrl-r, repeat the last change with . (dot). Delete all three "XXX " prefixes below using dw on the first one, then . on the next two.',
    hint: "Commands: u, Ctrl-r, .",
    start: `const a = XXX 1;
const b = XXX 2;
const c = XXX 3;`,
    target: `const a = 1;
const b = 2;
const c = 3;`,
  },
  {
    id: "counts",
    title: "13. Counts with operators: 3dw, 2dd",
    instructions:
      'Prefix a motion or operator with a number to repeat it. Put the cursor on "foo" and delete 3 words at once with d3w (or 3dw) to remove "foo bar baz ".',
    hint: "Commands: d3w, 3dw, 2dd, 5x",
    start: `const a = foo bar baz qux;`,
    target: `const a = qux;`,
  },
  {
    id: "macros",
    title: "14. Macros: q, @, @@",
    instructions:
      'Record a macro into register a with qa, perform the edit, stop with q, then replay it with @a. From line 1, record: A;<Esc>j, stop recording, then play the macro twice with @a to add the missing ";" to lines 2 and 3.',
    hint: "Commands: qa ... q, @a, @@, 2@a",
    start: `const a = 1
const b = 2
const c = 3`,
    target: `const a = 1;
const b = 2;
const c = 3;`,
  },
  {
    id: "marks",
    title: "15. Marks & jumps: m, `, '",
    instructions:
      'Set a mark with m{letter}, then jump back to it with `{letter} (exact position) or \'{letter} (start of its line). Set mark a on line 1, jump to the bottom with G, then jump back with `a and fix the broken string.',
    hint: "Commands: ma, `a, 'a, G, gg",
    start: `const target = "fix me here";
const a = 1;
const b = 2;
const c = 3;`,
    target: `const target = "fixed";
const a = 1;
const b = 2;
const c = 3;`,
  },
  {
    id: "text-objects-2",
    title: "16. More text objects: ib, is, ip",
    instructions:
      "Text objects also work for blocks/brackets (ib or i(), sentences (is), and paragraphs (ip). With the cursor anywhere inside the parentheses below, use cib to replace everything between ( and ) with the fixed arguments.",
    hint: "Commands: cib, ci(, dab, dip",
    start: `sum(1, 2, WRONG);`,
    target: `sum(1, 2, 3);`,
  },
  {
    id: "visual-block",
    title: "17. Visual block mode: Ctrl-v",
    instructions:
      'Visual block mode selects a rectangular column across lines. Use Ctrl-v, move down 2 lines (j j) while staying in column 1, press I, type "// ", then Esc to apply the comment prefix to all 3 lines at once.',
    hint: "Commands: Ctrl-v, I, A, Esc",
    start: `line one
line two
line three`,
    target: `// line one
// line two
// line three`,
  },
  {
    id: "substitute",
    title: "18. Substitute: :s and :%s",
    instructions:
      'Use the ex command :s/old/new/g to replace on one line, or :%s/old/new/g to replace across the whole file. Run :%s/foo/bar/g to rename every "foo" to "bar".',
    hint: "Commands: :s/old/new/g, :%s/old/new/g",
    start: `let foo = 1;
let foo2 = 2;
console.log(foo);`,
    target: `let bar = 1;
let bar2 = 2;
console.log(bar);`,
  },
  {
    id: "replace-mode",
    title: "19. Replace mode: R",
    instructions:
      'Replace mode overtypes characters instead of inserting them. Position the cursor on the first "A" and use R to enter replace mode, type BBBBB to overwrite all five characters, then Esc.',
    hint: "Commands: R, Esc",
    start: `const code = "AAAAA";`,
    target: `const code = "BBBBB";`,
  },
  {
    id: "increment-decrement",
    title: "20. Increment/decrement: Ctrl-a, Ctrl-x",
    instructions:
      "Ctrl-a increments the number under (or after) the cursor; Ctrl-x decrements it. Fix the version number with Ctrl-a and the retry count with Ctrl-x.",
    hint: "Commands: Ctrl-a, Ctrl-x",
    start: `const version = 1;
const retries = 5;`,
    target: `const version = 2;
const retries = 4;`,
  },
  {
    id: "registers",
    title: "21. Registers: \"ayy, \"ap, Ctrl-r in insert mode",
    instructions:
      'Named registers let you yank/paste without overwriting the default register. Visually select "keep" on line 1 and yank it into register a with "ay. Then on line 2, use ciw to change "old", and while in insert mode press Ctrl-r a to paste register a\'s contents before pressing Esc.',
    hint: 'Commands: "ay, "ap, ciw, Ctrl-r a (in insert mode)',
    start: `const a = "keep";
const b = "old";`,
    target: `const a = "keep";
const b = "keep";`,
  },
  {
    id: "indent-join",
    title: "22. Indent & join: >>, <<, J, gJ",
    instructions:
      'Indent a line with >>, unindent with <<, join the next line onto this one with J (adds a space) or gJ (no space). Indent line 2 with >> so it sits inside the function body, then join the last two lines with gJ so there is no space before the semicolon.',
    hint: "Commands: >>, <<, J, gJ",
    start: `function f() {
return 1;
}
const x = 1
;`,
    target: `function f() {
  return 1;
}
const x = 1;`,
  },
];
