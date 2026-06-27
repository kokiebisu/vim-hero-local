-- plugin-tutor.lua
-- Your personal plugin coach. Opens as a panel inside your real nvim.
-- Install: npm run setup  (from the vim-hero project)
-- Launch:  :PluginTutor   (or map it below)
--
-- Suggested mapping — add to your init.lua:
--   vim.keymap.set('n', '<leader>pt', '<cmd>PluginTutor<cr>', { desc = 'Plugin tutor' })

local M = {}

-- ─── Challenges ──────────────────────────────────────────────────────────────
--
-- type = "text"   — loads a snippet in the left pane, auto-advances when the
--                   buffer content matches `target`. Your real plugins run here!
-- type = "manual" — you practice in your own files; press <leader>tn when done.

local challenges = {

  -- ── Welcome ──────────────────────────────────────────────────────────────

  {
    type   = 'manual',
    title  = 'Welcome to your plugin tutor!',
    plugin = '👋 Getting started',
    desc   = [[
Hey! This panel is your coach.

Here's how it works:
  • Read the instructions here on the right
  • Do the thing in your files on the left
  • For some challenges, the left pane will
    have a practice snippet — just edit it!
  • When you're done, press:
      <leader>tn  →  next challenge
      <leader>tq  →  quit the tutor

That's it. Let's go!

Press <leader>tn to start your first challenge.]],
  },

  -- ── mini.surround ─────────────────────────────────────────────────────────

  {
    type   = 'text',
    title  = 'Wrap a word in quotes',
    plugin = 'mini.surround  →  gsa',
    desc   = [[
mini.surround lets you put things
around words — like quotes, brackets,
parentheses — in one quick move.

Think of it like gift-wrapping a word. 🎁

Your challenge:
  The word "foo" needs double quotes.

How to do it:
  1. Make sure you're in NORMAL mode
  2. Move your cursor ON the word "foo"
  3. Type:   gsaiw"

What that means:
  gsa  =  add a surrounding
  iw   =  around the inner word
  "    =  use double quotes

The pane will advance automatically
when the text matches the goal!]],
    start  = 'foo = getValue();',
    target = '"foo" = getValue();',
  },

  {
    type   = 'text',
    title  = 'Remove surrounding quotes',
    plugin = 'mini.surround  →  gsd',
    desc   = [[
Now let's take surroundings OFF.

gsd = "go surround delete"

Your challenge:
  Remove the double quotes from "hello".

How to do it:
  1. Move your cursor INSIDE the quotes
     (anywhere on the word hello)
  2. Type:   gsd"

What that means:
  gsd  =  delete a surrounding
  "    =  delete the double quotes

Quick tip:
  You can delete any surrounding:
    gsd(   →  remove parentheses
    gsd[   →  remove square brackets
    gsd{   →  remove curly braces]],
    start  = '"hello" = 1;',
    target = 'hello = 1;',
  },

  {
    type   = 'text',
    title  = 'Swap one surrounding for another',
    plugin = 'mini.surround  →  gsr',
    desc   = [[
gsr = "go surround replace"
It swaps one surrounding for another.

Your challenge:
  Change the double quotes to single quotes.

How to do it:
  1. Cursor anywhere inside the quotes
  2. Type:   gsr"'

What that means:
  gsr  =  replace a surrounding
  "    =  replace THIS type of quote
  '    =  with THIS type of quote

More examples you can try later:
  gsr('   →  swap parens for quotes
  gsr[{   →  swap brackets for braces]],
    start  = 'const msg = "hello world";',
    target = "const msg = 'hello world';",
  },

  -- ── dial.nvim ─────────────────────────────────────────────────────────────

  {
    type   = 'text',
    title  = 'Flip a boolean with one key',
    plugin = 'dial.nvim  →  <C-a> and <C-x>',
    desc   = [[
You already know Ctrl-a increases numbers.
dial.nvim makes it smarter — it can flip
all kinds of things, not just numbers!

Your challenge:
  Change "false" to "true".

How to do it:
  1. Move cursor ON the word "false"
  2. Press Ctrl-a   (hold Ctrl, press a)

That's it. dial cycles it to "true".

Other things dial can flip:
  true       →  false   (Ctrl-x to go back)
  let        →  const
  &&         →  ||
  1.2.3      →  1.2.4   (semver!)

Try them all later in your own files!]],
    start  = 'const enabled = false;',
    target = 'const enabled = true;',
  },

  {
    type   = 'text',
    title  = 'Swap "let" to "const"',
    plugin = 'dial.nvim  →  <C-a>',
    desc   = [[
Same key, different augend.

Your challenge:
  Change "let" to "const".

How to do it:
  1. Move cursor ON the word "let"
  2. Press Ctrl-a

dial.nvim knows that let and const are
a pair — so it cycles between them.

Ctrl-x would go the other way:
  const  →  let

This works anywhere in your code.
No more manually typing "const"!]],
    start  = 'let count = 0;',
    target = 'const count = 0;',
  },

  -- ── substitute.nvim ───────────────────────────────────────────────────────

  {
    type   = 'text',
    title  = 'Swap two words',
    plugin = 'substitute.nvim  →  cx',
    desc   = [[
cx lets you swap two words (or any two
pieces of text) without copy-pasting.

Think of it like ctrl+click in some
editors — mark one thing, mark another,
and they trade places. 🔄

Your challenge:
  Swap the words "first" and "second".

How to do it:
  1. Cursor ON "first"
  2. Type:   cxiw        (marks it — nothing
                          visible happens yet)
  3. Move cursor to "second"
  4. Type:   cxiw        (SWAP! both change)

What that means:
  cx   =  exchange operator
  iw   =  inner word

It's a 2-step move. First cx marks,
second cx executes the swap.]],
    start  = 'swap(first, second);',
    target = 'swap(second, first);',
  },

  -- ── flash.nvim ────────────────────────────────────────────────────────────

  {
    type   = 'manual',
    plugin = 'flash.nvim  →  s',
    title  = 'Teleport your cursor with s',
    desc   = [[
flash.nvim is like a teleporter.

Instead of scrolling or spamming hjkl
to reach something across the screen,
you just tell it 2 letters and jump.

How to use it:
  1. Open any file (or use the one on
     the left — it has a few lines)
  2. Press s  in normal mode
  3. Type the first 2 letters of where
     you want to go
  4. Flash highlights all matches and
     shows a label (a, b, c…)
  5. Press the label — you're there!

Example: to jump to "getValue"
  s  →  ge  →  press the label

Try it a few times on different words.
The more you use it, the faster you get.

Press <leader>tn when you've tried jumping
to at least 3 different spots.]],
  },

  {
    type   = 'manual',
    plugin = 'flash.nvim  →  s + operators',
    title  = 'Delete up to a flash target',
    desc   = [[
flash works with vim operators too.
This is where it gets really powerful.

You can use flash as the "motion" part
of any operator command.

Examples:
  ds<label>   →  delete TO that word
  ys<label>"  →  surround that word with "
  cs<label>   →  change from here to there

Try this:
  1. Open a file with some text
  2. Put cursor at the START of a line
  3. Type:  d  then immediately  s
  4. Type 2 letters of something to delete TO
  5. Press the label

This deletes everything from your cursor
to the flash target in one move!

Press <leader>tn when you've tried it.]],
  },

  -- ── harpoon ───────────────────────────────────────────────────────────────

  {
    type   = 'manual',
    plugin = 'harpoon  →  <leader>ha',
    title  = 'Mark your first file',
    desc   = [[
Harpoon is like browser bookmarks,
but for the files you're editing TODAY.

You mark the 3-4 files you're working
on, and jump between them with one key.
No searching. No fuzzy finding. Instant.

Step 1: mark a file
  1. Open any file you're working on
     (could be this project or yours)
  2. Press <leader>ha

That's it. The file is now in your list.

You won't see much yet — that's ok.
The next challenge shows you how to jump.

Press <leader>tn after you've marked
at least one file.]],
  },

  {
    type   = 'manual',
    plugin = 'harpoon  →  <leader>1  <leader>2  <leader>3',
    title  = 'Jump between marked files',
    desc   = [[
Now let's use the files you marked.

Do this:
  1. Open 2 more files (any files)
  2. Press <leader>ha  in each one
  3. Now press:
       <leader>1  →  jump to file #1
       <leader>2  →  jump to file #2
       <leader>3  →  jump to file #3

Notice: it's INSTANT.
No popup. No search. Just jump.

This is the whole point of harpoon:
you spend 2 seconds marking files once,
then jump between them all day for free.

Also try:
  ]h  →  next file in your harpoon list
  [h  →  previous file

Press <leader>tn when you've jumped
between at least 2 harpoon files.]],
  },

  {
    type   = 'manual',
    plugin = 'harpoon  →  <leader>hh',
    title  = 'Edit your harpoon list',
    desc   = [[
Your harpoon list is editable —
like a normal text buffer.

Press <leader>hh  to open the menu.

You'll see your marked files listed.
In this buffer you can:
  • Move lines up/down  (dd then p)
  • Delete a file from the list  (dd)
  • Press Enter on a file to jump to it

The order matters:
  Line 1  =  <leader>1
  Line 2  =  <leader>2
  Line 3  =  <leader>3

Tip: put the files you use MOST at
the top so they get the lowest numbers.

Press <leader>tn when done.]],
  },

  -- ── snacks.picker ─────────────────────────────────────────────────────────

  {
    type   = 'manual',
    plugin = 'snacks.picker  →  <leader><space>',
    title  = 'Find any file fast',
    desc   = [[
snacks.picker is like VS Code's Ctrl+P —
but smarter. It mixes recent files and
git files so what you want is usually
right at the top.

Try it:
  1. Press <leader><space>
  2. Start typing part of a filename
  3. Use j/k to move through results
  4. Press Enter to open the file

Other file finders:
  <leader>ff   →  all files in project
  <leader>fr   →  recently opened files
  <leader>fg   →  git files only

Inside the picker:
  Ctrl-v  →  open in vertical split
  Ctrl-s  →  open in horizontal split
  Esc     →  close without opening

Press <leader>tn when you've opened
a file through the picker.]],
  },

  {
    type   = 'manual',
    plugin = 'snacks.picker  →  <leader>/',
    title  = 'Search inside all your files',
    desc   = [[
<leader>/  opens live grep.

This searches the CONTENT of every file
in your project as you type.

Try it:
  1. Press <leader>/
  2. Type any word you know is somewhere
     in your project  (like "const" or
     "function" or "import")
  3. Watch results appear live
  4. j/k to move, Enter to jump to it

This replaces ripgrep in the terminal —
you get the same power without leaving
nvim.

Pro tip:
  <leader>sw  →  search for the word
                  your cursor is ON

  <leader>sb  →  search only the current
                  file (like Ctrl+F)

Press <leader>tn when you've found
something with live grep.]],
  },

  {
    type   = 'manual',
    plugin = 'snacks.picker  →  gd  gr',
    title  = 'Jump to definitions and references',
    desc   = [[
Your LSP navigation goes through
snacks.picker too.

On any symbol (function, variable, type):

  gd   →  go to where it's DEFINED
  gr   →  see everywhere it's USED
  gy   →  go to the TYPE definition
  gI   →  go to the IMPLEMENTATION

These open the picker when there are
multiple results, or jump directly if
there's only one match.

Try it:
  1. Open a file with a function call
  2. Put cursor on the function name
  3. Press gd  to jump to its definition
  4. Press Ctrl-o  to jump BACK
  5. Press gr  to see all references

Ctrl-o  =  jump back in jump history
Ctrl-i  =  jump forward again

Press <leader>tn when you've used gd
and gr on something.]],
  },

  -- ── oil.nvim ──────────────────────────────────────────────────────────────

  {
    type   = 'manual',
    plugin = 'oil.nvim  →  -',
    title  = 'Browse files like a text buffer',
    desc   = [[
oil.nvim shows your folders as a
normal text buffer you can navigate
with your vim keys.

Press  -  to open the folder of the
file you're currently editing.

Inside oil:
  hjkl  →  move around (it's vim!)
  Enter →  open file or enter folder
  -     →  go UP one folder level
  g.    →  show/hide hidden files

Notice: it looks like a list of files,
but it IS a text buffer. That means
you can edit it like any text.

Try:
  1. Press -  to open oil
  2. Navigate to a file with j/k
  3. Press Enter to open it
  4. Press -  to go back up

Press <leader>tn when done.]],
  },

  {
    type   = 'manual',
    plugin = 'oil.nvim  →  rename by editing',
    title  = 'Rename a file by editing text',
    desc   = [[
Here's the magic part of oil:

To rename a file, you just EDIT its
name in the buffer — like any text!

Try it:
  1. Press -  to open oil
  2. Move cursor to any file
  3. Press cw  to change the filename
     (or just edit the name in place)
  4. Type the new name
  5. Press :w  (write the buffer)
  6. oil renames the actual file! ✓

To move a file:
  1. dd  the line in one folder
  2. Navigate to the target folder
  3. p  to paste it
  4. :w  to confirm the move

This is why oil is powerful — your
whole filesystem is just text to edit.

Press <leader>tn when done.]],
  },

  -- ── gitsigns ──────────────────────────────────────────────────────────────

  {
    type   = 'manual',
    plugin = 'gitsigns  →  ]h  [h  <leader>ghp',
    title  = 'See your git changes inline',
    desc   = [[
gitsigns puts git info right inside
your editor — no terminal needed.

Look at the left edge of your editor.
See the colored bars? Those are "hunks"
— sections of code you've changed.

  ▎  =  added line
  ▎  =  changed line
     =  deleted line (above/below)

Try it on a file with git changes:
  ]h              →  jump to next hunk
  [h              →  jump to prev hunk
  <leader>ghp     →  preview the diff
                     in a floating window
  <leader>ghb     →  who wrote this line?
                     (git blame)

This is like running "git diff" but you
see it while you're editing, not after.

Press <leader>tn when you've jumped
through at least 2 hunks.]],
  },

  {
    type   = 'manual',
    plugin = 'gitsigns  →  <leader>ghs  <leader>ghr',
    title  = 'Stage one change at a time',
    desc   = [[
Usually "git add file" stages the
WHOLE file. With gitsigns you can
stage just ONE change (one hunk).

This is like "git add -p" but visual
and way faster.

Try it:
  1. Open a file with uncommitted changes
  2. ]h  →  jump to a hunk
  3. <leader>ghs  →  stage JUST this hunk
  4. The ▎ sign disappears (it's staged!)
  5. Jump to another hunk with ]h
  6. Stage it or skip it

To undo a local change (not yet staged):
  <leader>ghr  →  reset this hunk

To stage EVERYTHING in the file:
  <leader>ghS

After staging what you want, run
:Neogit or <leader>gg (lazygit) to
write your commit message.

Press <leader>tn when done.]],
  },

  -- ── trouble.nvim ──────────────────────────────────────────────────────────

  {
    type   = 'manual',
    plugin = 'trouble.nvim  →  <leader>xx',
    title  = 'See all errors in one panel',
    desc   = [[
trouble.nvim collects ALL the errors
and warnings in your project into one
panel, so you can fix them one by one.

Think of it like a to-do list of bugs.

Try it:
  1. Press <leader>xx  to open trouble
  2. You'll see errors from all files
  3. j/k to move between them
  4. Enter to jump to that error
  5. Press <leader>xx  again to close

Navigate without opening the panel:
  ]q  →  jump to next error
  [q  →  jump to previous error

Other views:
  <leader>xX  →  errors in THIS file only
  <leader>xQ  →  quickfix list in trouble

Tip: after a grep search, send results
to trouble with Ctrl-q inside the picker.
Then navigate them with ]q / [q.

Press <leader>tn when done.]],
  },

}

-- ─── State ───────────────────────────────────────────────────────────────────

local state = {
  current    = 1,
  buf_instr  = nil,
  buf_chal   = nil,
  win_instr  = nil,
  win_left   = nil,
  autocmd_id = nil,
  -- TODO: persist progress to vim.fn.stdpath('data') .. '/plugin-tutor.json'
}

-- ─── Helpers ─────────────────────────────────────────────────────────────────

local function normalize(s) return (s:gsub('%s+$', '')) end

local function buf_text(buf)
  return normalize(table.concat(vim.api.nvim_buf_get_lines(buf, 0, -1, false), '\n'))
end

local function set_readonly(buf, lines)
  vim.bo[buf].modifiable = true
  vim.api.nvim_buf_set_lines(buf, 0, -1, false, lines)
  vim.bo[buf].modifiable = false
end

local function render_panel(ch, idx, total)
  local sep = string.rep('─', 38)
  local progress_bar = (function()
    local done = idx - 1
    local pct = math.floor(done / total * 20)
    return '  [' .. string.rep('█', pct) .. string.rep('░', 20 - pct) .. ']'
        .. ('  %d/%d'):format(idx, total)
  end)()

  local lines = {
    '',
    progress_bar,
    '',
    '  ┌' .. sep .. '┐',
    ('  │  %-36s│'):format(ch.plugin),
    '  └' .. sep .. '┘',
    '',
    '  ' .. ch.title,
    '',
  }

  for line in (ch.desc or ''):gmatch('[^\n]*') do
    table.insert(lines, '  ' .. line)
  end

  table.insert(lines, '')
  table.insert(lines, '  ' .. sep)
  if ch.type == 'text' then
    table.insert(lines, '  ✦ Edit the left pane to match the goal.')
    table.insert(lines, '    Auto-advances when it matches. ✓')
  else
    table.insert(lines, '  ✦ <leader>tn  →  next challenge')
  end
  table.insert(lines, '  ✦ <leader>tq  →  quit')
  table.insert(lines, '')
  return lines
end

-- ─── Core ────────────────────────────────────────────────────────────────────

local function clear_autocmd()
  if state.autocmd_id then
    pcall(vim.api.nvim_del_autocmd, state.autocmd_id)
    state.autocmd_id = nil
  end
end

local function show_done()
  set_readonly(state.buf_instr, {
    '',
    '  ╔══════════════════════════════════════╗',
    '  ║                                      ║',
    '  ║   🎉  You finished the tutor!  🎉    ║',
    '  ║                                      ║',
    '  ╚══════════════════════════════════════╝',
    '',
    '  Plugins you covered:',
    '',
    '    mini.surround  →  gsa  gsd  gsr',
    '    dial.nvim      →  <C-a>  <C-x>',
    '    substitute     →  cx  cxx',
    '    flash.nvim     →  s  S',
    '    harpoon        →  <leader>ha  1-4',
    '    snacks.picker  →  <leader><space>  /',
    '    oil.nvim       →  -',
    '    gitsigns       →  ]h  [h  ghs',
    '    trouble        →  <leader>xx',
    '',
    '  The best way to keep these fresh:',
    '  use them in your actual work today.',
    '',
    '  Press <leader>tq to close.',
    '',
  })
  -- TODO: write progress to stdpath('data') .. '/plugin-tutor.json'
end

local function advance()
  clear_autocmd()
  if state.current >= #challenges then
    show_done()
    return
  end
  state.current = state.current + 1
  M.render()
end

function M.render()
  local ch = challenges[state.current]
  if not ch then return end

  -- Update instruction panel
  if vim.api.nvim_buf_is_valid(state.buf_instr) then
    set_readonly(state.buf_instr, render_panel(ch, state.current, #challenges))
  end

  -- Update left pane
  if ch.type == 'text' and ch.start then
    -- Load challenge snippet into the challenge buffer
    if vim.api.nvim_buf_is_valid(state.buf_chal) then
      vim.bo[state.buf_chal].modifiable = true
      vim.api.nvim_buf_set_lines(state.buf_chal, 0, -1, false,
        vim.split(ch.start, '\n', { plain = true }))
      if vim.api.nvim_win_is_valid(state.win_left) then
        vim.api.nvim_win_set_buf(state.win_left, state.buf_chal)
        vim.api.nvim_set_current_win(state.win_left)
        vim.api.nvim_win_set_cursor(state.win_left, { 1, 0 })
      end
    end

    -- Auto-check
    local target = normalize(ch.target)
    state.autocmd_id = vim.api.nvim_create_autocmd({ 'TextChanged', 'TextChangedI' }, {
      buffer   = state.buf_chal,
      callback = function()
        if buf_text(state.buf_chal) == target then
          vim.notify('✓ Nailed it! Moving on…', vim.log.levels.INFO)
          vim.defer_fn(advance, 700)
        end
      end,
    })
  else
    -- Manual challenge: restore user's window to whatever they had open,
    -- or just show a hint buffer if there's nothing there.
    if vim.api.nvim_win_is_valid(state.win_left) then
      local cur = vim.api.nvim_win_get_buf(state.win_left)
      -- Only replace if it's still showing the challenge buffer
      if cur == state.buf_chal then
        -- Put a friendly scratch note there
        local hint_buf = vim.api.nvim_create_buf(false, true)
        vim.bo[hint_buf].buftype = 'nofile'
        vim.api.nvim_buf_set_lines(hint_buf, 0, -1, false, {
          '',
          '  Practice area — open your own files here.',
          '  Read the instructions on the right →',
          '  Press <leader>tn when done.',
        })
        vim.api.nvim_win_set_buf(state.win_left, hint_buf)
      end
    end
  end
end

function M.start()
  state.win_left = vim.api.nvim_get_current_win()

  local cols  = vim.o.columns
  local lines = vim.o.lines
  local width = math.floor(cols * 0.38)
  local height = lines - 4

  -- Floating window on the right — bypasses edgy.nvim and any split management
  state.buf_instr = vim.api.nvim_create_buf(false, true)
  vim.bo[state.buf_instr].buftype  = 'nofile'
  vim.bo[state.buf_instr].filetype = 'markdown'

  state.win_instr = vim.api.nvim_open_win(state.buf_instr, true, {
    relative  = 'editor',
    width     = width,
    height    = height,
    col       = cols - width - 2,
    row       = 1,
    style     = 'minimal',
    border    = 'rounded',
    zindex    = 200,
    focusable = true,
  })
  vim.cmd('redraw')

  -- Scratch buffer for text challenges (loaded into the left window)
  state.buf_chal = vim.api.nvim_create_buf(false, true)
  vim.bo[state.buf_chal].buftype  = 'nofile'
  vim.bo[state.buf_chal].filetype = 'javascript'

  vim.keymap.set('n', '<leader>tn', advance, { desc = 'Plugin tutor: next' })
  vim.keymap.set('n', '<leader>tq', M.close,  { desc = 'Plugin tutor: quit' })

  state.current = 1
  M.render()
end

function M.close()
  clear_autocmd()
  pcall(vim.keymap.del, 'n', '<leader>tn')
  pcall(vim.keymap.del, 'n', '<leader>tq')
  -- TODO: save progress here
  if vim.api.nvim_win_is_valid(state.win_instr) then
    vim.api.nvim_win_close(state.win_instr, true)
  end
end

-- ─── Command ─────────────────────────────────────────────────────────────────

vim.api.nvim_create_user_command('PluginTutor', M.start, {
  desc = 'Open the interactive plugin tutor',
})

return M
