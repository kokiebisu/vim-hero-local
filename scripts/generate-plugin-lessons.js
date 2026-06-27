#!/usr/bin/env node
// Reads ~/.config/nvim/lua/plugins/ to extract your actual keybinds,
// then generates plugin-specific vim-hero lessons into src/lessons/plugin-data.js.
// Run with: npm run generate

import fs from 'fs';
import path from 'path';
import os from 'os';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const NVIM_PLUGINS = path.join(os.homedir(), '.config/nvim/lua/plugins');
const OUT = path.join(__dirname, '..', 'src', 'lessons', 'plugin-data.js');

function readPlugin(name) {
  try { return fs.readFileSync(path.join(NVIM_PLUGINS, `${name}.lua`), 'utf8'); }
  catch { return ''; }
}

// Extract name = "value" assignments (for opts/mappings tables)
function extractMappings(content) {
  const out = {};
  for (const [, k, v] of content.matchAll(/(\w+)\s*=\s*["']([^"'\n]+)["']/g)) {
    out[k] = v;
  }
  return out;
}

// Extract { "key", ..., desc = "..." } entries from a keys table
function extractKeyDescs(content) {
  const out = {};
  for (const [, key, desc] of content.matchAll(/\{\s*["']([^"'\n]+)["'][^{}]*?desc\s*=\s*["']([^"']+)["']/gs)) {
    out[desc] = key;
  }
  return out;
}

const s = (key, instructions, solution, start, target) =>
  ({ key, instructions, solution, start, target });

// ─── Lesson generators ───────────────────────────────────────────────────────

function miniSurroundLesson(n) {
  const m = extractMappings(readPlugin('mini-surround'));
  const add = m.add || 'gsa';
  const del = m.delete || 'gsd';
  const rep = m.replace || 'gsr';

  return {
    id: 'plugin-mini-surround',
    title: `${n}. mini.surround: ${add} ${del} ${rep}`,
    steps: [
      s(add,
        `In nvim, \`${add}iw"\` wraps the inner word under cursor in double quotes. Navigate to the target word and produce the result here.`,
        `${add}iw"`,
        'foo = getValue();',
        '"foo" = getValue();'),
      s(add,
        `In nvim, \`${add}iw(\` wraps the inner word in parentheses. Produce the result here.`,
        `w, ${add}iw(`,
        'return value;',
        'return (value);'),
      s(add,
        `In nvim, \`${add}iw'\` wraps the word in single quotes. Produce the result here.`,
        `w, ${add}iw'`,
        `return status;`,
        `return 'status';`),

      s(del,
        `In nvim, \`${del}"\` removes the surrounding double quotes (cursor must be inside them). Produce the result here.`,
        `l, ${del}"`,
        '"hello" = 1;',
        'hello = 1;'),
      s(del,
        `In nvim, \`${del}(\` strips surrounding parentheses. Produce the result here.`,
        `l, ${del}(`,
        '(value + 1)',
        'value + 1'),
      s(del,
        `In nvim, \`${del}[\` removes surrounding square brackets. Produce the result here.`,
        `l, ${del}[`,
        '[items]',
        'items'),

      s(rep,
        `In nvim, \`${rep}"'\` replaces double quotes with single quotes. Produce the result here.`,
        `l, ${rep}"'`,
        '"hello"',
        "'hello'"),
      s(rep,
        `In nvim, \`${rep}([\` replaces parentheses with square brackets. Produce the result here.`,
        `l, ${rep}([`,
        'fn(a, b)',
        'fn[a, b]'),
      s(rep,
        `In nvim, \`${rep}'"\` swaps single quotes for double quotes. Produce the result here.`,
        `l, ${rep}'"`,
        `import x from 'module';`,
        `import x from "module";`),
    ],
  };
}

function dialLesson(n) {
  const k = extractKeyDescs(readPlugin('dial'));
  const inc = k['Increment'] || '<C-a>';
  const dec = k['Decrement'] || '<C-x>';

  return {
    id: 'plugin-dial',
    title: `${n}. dial.nvim: smart ${inc} / ${dec}`,
    steps: [
      s(inc,
        `dial.nvim makes \`${inc}\` cycle booleans. With cursor on "false", it flips to "true". Navigate to the value and produce the result here.`,
        `w, w, w, ${inc}`,
        'const enabled = false;',
        'const enabled = true;'),
      s(inc,
        `\`${inc}\` on "let" cycles to "const" (registered augend). Produce the result here.`,
        inc,
        'let count = 0;',
        'const count = 0;'),
      s(inc,
        `\`${inc}\` on "&&" cycles to "||". Navigate to "&&" and produce the result here.`,
        `w, w, ${inc}`,
        'if (a && b) {}',
        'if (a || b) {}'),

      s(dec,
        `\`${dec}\` on "true" cycles to "false". Navigate to the value and produce the result here.`,
        `w, w, w, ${dec}`,
        'const debug = true;',
        'const debug = false;'),
      s(dec,
        `\`${dec}\` on "const" cycles back to "let". Produce the result here.`,
        dec,
        'const limit = 100;',
        'let limit = 100;'),
      s(dec,
        `\`${dec}\` on "||" cycles to "&&". Navigate to "||" and produce the result here.`,
        `w, w, ${dec}`,
        'if (x || y) {}',
        'if (x && y) {}'),
    ],
  };
}

function substituteLesson(n) {
  const k = extractKeyDescs(readPlugin('substitute'));
  const cx = k['Exchange operator'] || 'cx';
  const cxx = k['Exchange line'] || 'cxx';

  return {
    id: 'plugin-substitute',
    title: `${n}. substitute.nvim: ${cx} exchange`,
    steps: [
      s(cx,
        `\`${cx}iw\` marks a word for exchange. A second \`${cx}iw\` on another word swaps them. Swap "first" and "second" here.`,
        `w, w, ${cx}iw, ww, ${cx}iw`,
        'swap(first, second);',
        'swap(second, first);'),
      s(cx,
        `Exchange two identifiers: \`${cx}iw\` on "min", then \`${cx}iw\` on "max" swaps them.`,
        `w, w, ${cx}iw, ww, ${cx}iw`,
        'return min + max;',
        'return max + min;'),
      s(cx,
        `Swap the two operands using \`${cx}iw\` on each.`,
        `w, w, w, ${cx}iw, w, w, ${cx}iw`,
        'const r = left - right;',
        'const r = right - left;'),

      s(cxx,
        `\`${cxx}\` marks the current line; repeat on another line to swap them. Fix the order here.`,
        `${cxx}, j, ${cxx}`,
        'const b = 2;\nconst a = 1;',
        'const a = 1;\nconst b = 2;'),
      s(cxx,
        `Use \`${cxx}\` to exchange these two lines — they're in the wrong order.`,
        `${cxx}, j, ${cxx}`,
        'const second = "b";\nconst first = "a";',
        'const first = "a";\nconst second = "b";'),
      s(cxx,
        `The imports are reversed — swap the lines with \`${cxx}\`.`,
        `${cxx}, j, ${cxx}`,
        "import { b } from './b';\nimport { a } from './a';",
        "import { a } from './a';\nimport { b } from './b';"),
    ],
  };
}

// ─── Main ────────────────────────────────────────────────────────────────────

const FIRST_LESSON_NUMBER = 23;

const lessons = [
  miniSurroundLesson(FIRST_LESSON_NUMBER),
  dialLesson(FIRST_LESSON_NUMBER + 1),
  substituteLesson(FIRST_LESSON_NUMBER + 2),
];

const banner = [
  '// AUTO-GENERATED by scripts/generate-plugin-lessons.js',
  '// Do not edit directly — run: npm run generate',
  '',
].join('\n');

fs.writeFileSync(
  OUT,
  banner + 'export const pluginLessons = ' + JSON.stringify(lessons, null, 2) + ';\n',
);

console.log(`Generated ${lessons.length} plugin lessons → ${path.relative(process.cwd(), OUT)}`);
for (const l of lessons) {
  console.log(`  ${l.title} (${l.steps.length} steps)`);
}
