#!/usr/bin/env node
// Copies nvim/plugin-tutor.lua → ~/.config/nvim/lua/plugin-tutor.lua

import fs from 'fs';
import path from 'path';
import os from 'os';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC  = path.join(__dirname, '..', 'nvim', 'plugin-tutor.lua');
const DEST = path.join(os.homedir(), '.config', 'nvim', 'lua', 'plugin-tutor.lua');

fs.mkdirSync(path.dirname(DEST), { recursive: true });
fs.copyFileSync(SRC, DEST);
console.log(`Installed: ${DEST}`);
console.log('');
console.log('To use in nvim, add one of these:');
console.log('  Option A — keymap in your init.lua:');
console.log("    vim.keymap.set('n', '<leader>pt', '<cmd>PluginTutor<cr>')");
console.log('');
console.log('  Option B — run directly from nvim:');
console.log("    :lua require('plugin-tutor').start()");
console.log('');
console.log("  Option C — :PluginTutor  (command registered on require)");
