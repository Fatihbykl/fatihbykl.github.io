---
title: "Keyboard Shortcuts"
description: "Every default keyboard shortcut of the FuzzyIDE code editor, Fuzzy Notes, the Git window, and the Native Terminal."
slug: docs/fuzzyide/guide/shortcuts
---

FuzzyIDE provides both customizable and fixed (industry-standard) keyboard shortcuts to maximize your coding speed. *Mac users can use `Cmd` instead of `Ctrl` – the two are treated the same.*

Shortcuts marked with ⚙ can be changed in **Preferences › Code IDE › Keybindings** (Fuzzy Notes shortcuts also in **Fuzzy Notes › Settings › Hotkeys**).

## Code Editor

### Files & Compilation

| Shortcut | Action | |
|---|---|---|
| `Ctrl+S` | Save the active file | ⚙ |
| `Ctrl+R` | Save all and compile | ⚙ |
| `Ctrl+Shift+R` | Reload Domain (compile first if needed) | ⚙ |
| `Ctrl+Alt+M` | Open Fuzzy Notes | ⚙ |
| `Ctrl+Alt+N` | Quick Scratchpad (works anywhere in Unity) | ⚙ |

### Basic Editing

| Shortcut | Action | |
|---|---|---|
| `Ctrl+Z` | Undo | ⚙ |
| `Ctrl+Y` or `Ctrl+Shift+Z` | Redo | ⚙ |
| `Ctrl+C` / `Ctrl+X` / `Ctrl+V` | Copy / Cut / Paste | ⚙ |
| `Ctrl+A` | Select all | ⚙ |
| `Ctrl+L` | Select line | ⚙ |

### Advanced Code Editing

| Shortcut | Action | |
|---|---|---|
| `Ctrl+Space` | Auto-complete | ⚙ |
| `Alt+Enter` | Quick fix / quick actions | ⚙ |
| `Ctrl+D` | Duplicate line or selection | ⚙ |
| `Ctrl+Shift+L` | Delete line | ⚙ |
| `Alt+↑` / `Alt+↓` | Move line up / down | ⚙ |
| `Ctrl+Enter` | Insert line below | ⚙ |
| `Ctrl+Shift+Enter` | Insert line above | ⚙ |
| `Ctrl+/` | Toggle line comment | ⚙ |
| `Tab` / `Shift+Tab` | Indent / outdent selection; next / previous snippet placeholder | |
| `Ctrl+Alt+F` (also `Ctrl+Alt+L`) | Format document | ⚙ |
| `Ctrl+Shift+Alt+F` | Code cleanup (remove unused usings, sort, format) | ⚙ |
| `Ctrl+↑` / `Ctrl+↓` | Add a caret above / below (multi-caret) | |
| `↑` / `↓` in signature help | Previous / next overload | |

### Search & Code Navigation

| Shortcut | Action | |
|---|---|---|
| `Ctrl+F` | Find in file | ⚙ |
| `Ctrl+H` | Find and replace in file | ⚙ |
| `Ctrl+Shift+F` | Find in Files (project-wide search & replace) | ⚙ |
| `Ctrl+P` | Quick Open (files; `#` `@` `:` `>` prefixes) | ⚙ |
| `Ctrl+Shift+P` | Command palette | ⚙ |
| `Ctrl+T` | Go to symbol in workspace | ⚙ |
| `Ctrl+Shift+O` | Go to symbol in file | ⚙ |
| `Ctrl+G` | Go to line | ⚙ |
| `F12` / `Ctrl+click` | Go to definition | ⚙ |
| `Shift+F12` | Find all references | ⚙ |
| `F2` | Semantic rename | ⚙ |
| `Alt+←` / `Alt+→` | Navigate back / forward | ⚙ |
| `Ctrl+Shift+M` | Toggle Problems panel | ⚙ |
| `Ctrl+Tab` | Recent files switcher | |
| `Esc` | Close search bars, completion lists, and popups | |

### View

| Shortcut | Action | |
|---|---|---|
| `Ctrl+=` / `Ctrl+-` | Zoom in / out (also `Ctrl+wheel`) | ⚙ |
| `Ctrl+0` | Reset zoom | ⚙ |

### Cursor & Selection

| Shortcut | Action |
|---|---|
| `Ctrl+←` / `Ctrl+→` | Move by word |
| `Home` / `End` | Start / end of line |
| `Ctrl+Home` / `Ctrl+End` | Start / end of file |
| `Shift+[movement]` | Extend the selection |
| Double-click / triple-click | Select word / line |

### Explorer

| Shortcut | Action |
|---|---|
| `F2` | Rename |
| `Ctrl+D` | Duplicate |
| `Delete` | Delete |

## Fuzzy Notes

### Workspace

| Shortcut | Action | |
|---|---|---|
| `Ctrl+O` | Quick switcher (open or create a note) | ⚙ |
| `Ctrl+P` | Command palette | ⚙ |
| `Ctrl+Shift+F` | Search all notes | ⚙ |
| `Ctrl+Alt+D` | Open today's daily note | ⚙ |
| `Ctrl+G` | Open graph view | ⚙ |
| `Ctrl+Alt+[` / `Ctrl+Alt+]` | Toggle left / right sidebar | ⚙ |
| `Ctrl+\` | Split right | ⚙ |
| `Ctrl+Shift+\` | Split down | ⚙ |
| `Ctrl+W` | Close tab | ⚙ |
| `Ctrl+Tab` / `Ctrl+Shift+Tab` | Next / previous tab | ⚙ |
| `` Ctrl+` `` | Focus next pane | ⚙ |
| `Alt+←` / `Alt+→` | Navigate back / forward | ⚙ |
| `F11` | Focus mode | ⚙ |
| `Alt+click` | Open a note to the right | |

### Editor

| Shortcut | Action | |
|---|---|---|
| `Ctrl+B` | Bold | ⚙ |
| `Ctrl+I` | Italic | ⚙ |
| `Ctrl+K` | Insert `[[link]]` | ⚙ |
| `Ctrl+Enter` | Toggle task | ⚙ |
| `Ctrl+F` | Find in note | ⚙ |
| `Ctrl+E` | Toggle reading view | ⚙ |
| `Ctrl+=` / `Ctrl+-` / `Ctrl+0` | Zoom in / out / reset | ⚙ |
| `Alt+↑` / `Alt+↓` | Move line | ⚙ |
| `Ctrl+D` / `Ctrl+Shift+L` | Duplicate / delete line | ⚙ |
| `Ctrl+click` | Open link | |
| `/` · `[[` · `#` | Slash commands · link autocomplete · tag autocomplete | |

### Quick Scratchpad

| Shortcut | Action |
|---|---|
| `Ctrl+Enter` | Save and close |

## Git Window

| Shortcut | Action |
|---|---|
| `F5` or `Ctrl+R` | Refresh status |
| `Ctrl+Enter` (in the commit message) | Commit |
| `Enter` / `Esc` (in dialogs) | Confirm / cancel |

## Native Terminal

| Shortcut | Action |
|---|---|
| `Ctrl+C` | Copy selection, or interrupt (SIGINT) without a selection |
| `Ctrl+Shift+C` | Copy |
| `Ctrl+V` / `Ctrl+Shift+V` | Paste |
| `Ctrl+K` | Clear the screen |
| `Ctrl+Shift+T` | New tab |
| `Ctrl+Shift+W` | Close tab |
| `Ctrl+=` / `Ctrl+-` / `Ctrl+0` | Font size bigger / smaller / reset |
| `Shift+PageUp` / `Shift+PageDown` | Scroll the history |
| `Shift+Enter` | Newline (multi-line prompts) |
| `Ctrl+click` | Open a URL or `file:line` |
| `Shift+drag` | Select text while a program captures the mouse |

> **Note:** Some defaults share a key in different contexts (for example `Ctrl+P` is Quick Open in the code editor and the command palette in Fuzzy Notes, and `Ctrl+Enter` inserts a line in code but toggles a task in notes). Each one only applies in its own window.
