---
title: "Toolbar & Core Navigation"
description: "Instant access to core IDE controls: explorer, split view, save, Find in Files, watch and AI panels, Git, and compilation controls."
slug: docs/fuzzyide/guide/toolbar
---

The top toolbar of the IDE window gives you instant access to the core features you need during development. From left to right:

![Toolbar](/images/fuzzyide/toolbar.png)

## Layout
- **Toggle Explorer** (Project icon): Opens or closes the project file tree on the left side.
- **Toggle Split View:** Splits the editor into two side-by-side panes, each with its own tabs. Ideal for comparing code or reading a reference file while writing another.

## Editor Tools
- **Save All Files:** Saves every unsaved document. `Ctrl+S` (`Cmd+S` on macOS) saves the active file.
- **Find in Project** (Search icon): Opens [Find in Files](/docs/fuzzyide/guide/navigation-search/#find-in-files) (`Ctrl+Shift+F`) to search and replace across the entire project.

## Panels
- **Toggle Watch & Diagnostics Panel** (debugger icon): Shows the [Live Watch](/docs/fuzzyide/guide/live-watch/) panel, where you can monitor variable values in real time during Play Mode.
- **Toggle AI Assistant Panel:** Opens the integrated [AI Assistant](/docs/fuzzyide/guide/ai-assistant/) sidebar.

Both panels have a **↗** button to detach them into standalone Unity windows.

## Git
The **Git** button shows the current branch and the number of changed files. Click it to open the [Git window](/docs/fuzzyide/guide/git/). When the project isn't a Git repository yet, clicking it lets you initialize one.

## Compilation Controls
On the right side of the toolbar:

- **Policy dropdown:** Switch between **Unity Default** and **Lock Domain Reload**.
- **Compile** (`Ctrl+R`): Saves all files and compiles the changes.
- **Reload Domain** (`Ctrl+Shift+R`): Compiles if needed and loads the new code – only when compilation succeeds.
- **Pending badge:** The number of changed files that are not compiled yet. Click it to compile.
- **Status:** Whether the code is compiling, compiled but not loaded, failed, or up to date.

See [Compilation & Domain Reload](/docs/fuzzyide/guide/compilation/) for details.

## Beyond the Toolbar
Most actions are also available without the mouse:

- `Ctrl+P` – quick open files, symbols (`#`, `@`), lines (`:`) and commands (`>`)
- `Ctrl+Shift+P` – command palette
- `Ctrl+Shift+M` – Problems panel
- `Ctrl+Tab` – recent files switcher

See [Navigation & Search](/docs/fuzzyide/guide/navigation-search/) and [Keyboard Shortcuts](/docs/fuzzyide/guide/shortcuts/).
