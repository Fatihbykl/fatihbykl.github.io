---
title: "Native Terminal"
description: "A real ConPTY-backed terminal inside Unity: multiple shells and tabs, full VT rendering, mouse support, clickable links and file paths, themes, and sessions that survive domain reloads."
slug: docs/fuzzyide/guide/terminal
---

FuzzyIDE includes a native terminal, so you can run Git, Node, build scripts, package managers, and AI coding agents without leaving Unity. It is not a simple output log: each tab runs a real shell through a pseudo console (ConPTY on Windows), and the output is rendered by a full terminal emulator. Interactive and full-screen programs such as **Claude Code**, `vim`, `htop`, or `lazygit` work as they do in Windows Terminal.

## Opening the Terminal

`Window > Fuzzy Logic Labs > Fuzzy IDE > Native Terminal`

New tabs start in the **root folder of your Unity project**.

## Shells & Tabs

- Click **+** to choose a shell for a new tab, or press `Ctrl+Shift+T` to open one with the default shell.
- Available shells on Windows: **PowerShell 7 (Core)** (if installed), **Windows PowerShell**, **Command Prompt (cmd.exe)**, and **Git Bash** (if installed). On macOS and Linux: Zsh, Bash, Fish, PowerShell Core, and `sh` – whichever are installed. The status bar shows the active shell and the size in columns × rows.
- **⌫** clears the terminal buffer (`Ctrl+K`), and **↻** restarts the shell of the active tab (killing its process tree).
- Click a tab to switch to it. Close it with its **×** button or `Ctrl+Shift+W`.
- Right-click a tab for **Rename Tab…**, **Duplicate Tab**, and **Close Tab**.

### Sessions survive domain reloads
When Unity reloads the script domain, the shell processes keep running and FuzzyIDE reattaches to them: tabs, their names, and their screen contents come back as they were. (Restarting Unity starts fresh shells.)

## Rendering

- Colors from the 16-color and 256-color palettes, plus bold, underline, and inverse text.
- Box-drawing and block characters are drawn as crisp shapes, so TUI borders line up without gaps.
- Alternate screen, scroll regions, synchronized output, and window titles are handled, which keeps full-screen apps free of flicker and stale text.
- The terminal resizes the pseudo console along with the window, and the prompt stays where it belongs after resizing.

## Mouse & Selection

- **Drag** to select text. Selection follows the scrollback, and dragging past the edge scrolls automatically.
- **Mouse wheel** scrolls the history. `Shift+PageUp` / `Shift+PageDown` scroll by a page.
- Programs that request mouse input (e.g. Claude Code, `vim`, `htop`) receive clicks and the wheel. Hold **Shift** to select text instead.
- **Ctrl+click** (Cmd+click on macOS) a link to open it:
  - **URLs** (`https://…`) open in your browser.
  - **File paths** open in FuzzyIDE – with the line number when the output contains one, in any of the common forms `path:12`, `path:12:5`, `path(12,5)`, `path, line 12`, or `path#L12`. Compiler errors and stack traces become clickable. Other project assets open the way Unity opens them.

## Keyboard

| Shortcut | Action |
|---|---|
| `Ctrl+C` | Copy the selection; without a selection it sends **interrupt** (SIGINT) to the program |
| `Ctrl+Shift+C` | Copy the selection |
| `Ctrl+V` / `Ctrl+Shift+V` | Paste |
| `Ctrl+K` | Clear the screen |
| `Ctrl+Shift+T` | New tab |
| `Ctrl+Shift+W` | Close the active tab |
| `Ctrl+=` / `Ctrl+-` / `Ctrl+0` | Increase / decrease / reset the font size |
| `Shift+PageUp` / `Shift+PageDown` | Scroll the history by a page |
| `Shift+Enter` | Insert a newline (multi-line input in Claude Code and similar tools) |
| `Shift+Tab` | Back-tab |

All other keys are passed to the shell the way xterm sends them: `Ctrl+A`…`Ctrl+Z`, `Ctrl+Space`, `Alt` as a Meta prefix, function keys, and arrows/Home/End/PageUp/PageDown with Shift, Alt, or Ctrl modifiers. Focus changes are reported to programs that ask for them.

## Context Menu

Right-click inside the terminal:

- **Copy**, **Paste**, **Select All**
- **Appearance › Theme:** **Campbell** (the Windows Terminal default), **One Half Dark**, or **Fuzzy (classic)**.
- **Appearance › Crisp Text:** Renders glyphs hinted at the exact pixel size of your display for sharper text (on by default).
- **Debug › Record Raw Output:** Records everything a tab receives to `Logs/FuzzyTerminal/*.ftrec`. Attach the file when reporting a rendering problem.
- **Reset Session:** Closes the active tab and starts a fresh one.

Theme, crisp text, and font size are remembered between sessions.

## Running Commands From Notes

Shell code blocks in [Fuzzy Notes](/docs/fuzzyide/guide/notes-editor/#code-blocks) have a **Run** button that sends the commands to the terminal, which makes notes a convenient place for build and setup recipes.

:::tip[Running Claude Code in Unity]
FuzzyIDE's terminal is designed to run AI coding agents such as Claude Code. If you use the **Lock Domain Reload** compilation policy, Unity compiles in the background while the agent edits files, and nothing reloads until you press **Reload Domain** – so the session is never interrupted mid-task. See [Compilation & Domain Reload](/docs/fuzzyide/guide/compilation/).
:::
