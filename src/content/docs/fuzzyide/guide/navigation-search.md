---
title: "Navigation & Search"
description: "Move around your project fast: Quick Open with symbol, line and command prefixes, command palette, Find & Replace in Files, Problems panel, navigation history, tabs, explorer, and status bar."
slug: docs/fuzzyide/guide/navigation-search
---

FuzzyIDE borrows the navigation model of VS Code and Rider, so you rarely need the mouse to get somewhere.

## Quick Open

**Shortcut:** `Ctrl+P`

`Ctrl+P` opens a fuzzy search over every file in the project. Type a few letters of a file name (`plmo` finds `PlayerMotor.cs`) and press Enter.

Start the query with a prefix to search something else:

| Prefix | Searches | Direct shortcut |
|---|---|---|
| *(none)* | Files | `Ctrl+P` |
| `#` | Symbols (classes, methods, fields…) in the whole workspace | `Ctrl+T` |
| `@` | Symbols in the current file | `Ctrl+Shift+O` |
| `:` | Go to a line number in the current file | `Ctrl+G` |
| `>` | Commands | `Ctrl+Shift+P` |

## Command Palette

**Shortcut:** `Ctrl+Shift+P`

The command palette lists every IDE command with its shortcut, for example:

- **File:** Save, Save All
- **Go to:** File, Symbol in Workspace, Symbol in File, Line
- **Search:** Find in Files · **View:** Problems, Toggle Explorer, Toggle Split Editor, Zoom
- **Edit:** Find, Format Document, Toggle Line Comment, Duplicate Line, Insert Line Above/Below, Undo, Redo
- **Code:** Cleanup, Go to Definition, Find All References, Rename Symbol
- **Unity:** Recompile Scripts, Reload Domain
- **Open:** [Fuzzy Notes](/docs/fuzzyide/guide/fuzzy-notes/), [Git](/docs/fuzzyide/guide/git/), [Terminal](/docs/fuzzyide/guide/terminal/), [Snippets File](/docs/fuzzyide/guide/smart-code/#snippets)
- **Preferences:** [Fuzzy IDE Settings](/docs/fuzzyide/guide/settings/)

## Navigation History

Every jump – go to definition, search results, quick open, problems – is recorded. Use `Alt+←` to go back and `Alt+→` to go forward, just like in a browser.

## Go to Definition & References

- `F12` or **Ctrl+click** on a symbol jumps to its definition.
- **Ctrl+click on a declaration** (a class, method, or property name where it is defined) lists its references instead, like in Rider.
- `Shift+F12` finds all references across the project.
- `F2` renames a symbol and all of its references (see [Smart Code](/docs/fuzzyide/guide/smart-code/#refactoring)).

## Find & Replace in the Current File

- `Ctrl+F` opens the find bar, pre-filled with the selected text or the word under the caret.
- `Ctrl+H` opens find and replace.
- Matches are also marked on the scrollbar.

## Find in Files

**Shortcut:** `Ctrl+Shift+F`

Search – and replace – across the whole project. Also available from the 🔍 button on the toolbar.

- **Aa** – match case, **W** – whole word, **.\*** – regular expression.
- **Files to include:** a comma-separated filter, e.g. `*.cs, Scripts/, !Tests/` (`!` excludes).
- Results are grouped by file with a match count. Click a result to open the file at that line.
- **Replace All** replaces every match in every listed file. In regex mode the replacement can use groups like `$1`.
- Press Enter to search immediately and Esc to close.

## Problems Panel

**Shortcut:** `Ctrl+Shift+M`

The Problems panel lists the compiler and live Roslyn diagnostics (including FuzzyIDE's Unity analyzers) of the whole project, grouped by file.

- Toggle **Errors** and **Warnings**, or limit the list to the **Current File**.
- Filter by message or file name.
- Click an entry to jump to its line and column.

You can also open it by clicking the error/warning count in the status bar.

## Tabs

- A dot on a tab marks unsaved changes.
- **Ctrl+Tab** opens the **Recent Files** switcher, most recently used first. Keep `Ctrl` held and press `Tab` / `Shift+Tab` (or the arrow keys) to move through the list; release `Ctrl` (or press Enter) to switch. Esc cancels.
- Right-click a tab for **Close Others**, **Close Tabs to the Right**, **Close Saved**, **Close All**, **Copy Path**, **Copy Relative Path**, and **Reveal in Project Window**.

## Split View

Click **Toggle Split View** on the toolbar (or run *View: Toggle Split Editor*) to edit two files side by side. Each pane has its own tabs. In the explorer, **Open to Side (Split View)** opens a file directly in the other pane.

## Explorer

The explorer on the left shows your project's scripts and folders.

**Header buttons:** New File / Script, New Folder, **Filter by Errors** (show only files with errors), **Filter by Changes** (show only modified or untracked files), Refresh Explorer, and Collapse All Folders.

**Right-click a file or folder:**

- **Open** / **Open to Side (Split View)**
- **New C# Script…**, **New Shader…**, **New Asmdef…**, **New File…**, **New Folder…**
- **Rename… (F2)**, **Duplicate (Ctrl+D)**, **Delete (Delete)**
- **Copy Path**, **Copy Relative Path**, **Reveal in Explorer**, **Ping in Project Window**

New C# scripts use the `rootNamespace` of their assembly definition. With Git enabled, files and folders carry change badges, and files with compiler errors are marked.

## Status Bar

The status bar at the bottom of the IDE window shows, from left to right:

| Item | Description |
|---|---|
| **Errors / warnings** | Click to open the Problems panel. Right-click › **Create Bug Notes in Fuzzy Notes**. |
| **Pending changes** | Files changed but not compiled yet. Click to compile (`Ctrl+R`). |
| **⎇ Branch** | The current Git branch. |
| **CRLF / LF** | Line endings of the file. Click to convert; the change is applied on the next save. |
| **Encoding** | `UTF-8` or `UTF-8 with BOM`. FuzzyIDE keeps a file's BOM, line endings, and final newline as they were. |
| **Spaces: N** | Indentation width. |
| **Language** | The language of the file. |
| **Ln, Col** | Caret position, plus the selection size when text is selected. |

## Scrollbar Overview

The vertical scrollbar doubles as an overview ruler of the whole file: Git changes on the left, search matches in the middle, errors and warnings on the right, and the caret line.
