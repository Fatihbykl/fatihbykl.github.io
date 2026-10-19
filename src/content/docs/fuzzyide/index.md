---
title: "Overview & Getting Started"
description: "A modern, high-performance internal C# editor, Git client, Markdown knowledge base, real-time live variable tracker, and native terminal for Unity 6."
slug: docs/fuzzyide
---

![FuzzyIDE Showcase](/images/fuzzyide/fuzzy_ide_cover.png)

**FuzzyIDE** brings modern code editor ergonomics and runtime intelligence directly into the Unity Editor. It provides a lightning-fast internal C# code editor with Roslyn-powered code intelligence, a full Git client, an Obsidian-compatible notes workspace, real-time variable tracking, a native terminal that runs modern CLI tools, and a project-aware AI assistant.

:::tip[Zero Context Switching]
Keep your eyes on the scene and your code simultaneously. No more waiting for heavy external IDEs or wrestling with window focus loss during rapid gameplay prototyping.
:::

---

## 1. Key Capabilities

### ⚡ Blazing Fast Virtualization Engine
Opening a 10,000-line state machine or AI behavior tree? FuzzyIDE's custom UI Toolkit virtualization engine renders only what is visible within your viewport. One shared Roslyn compilation per assembly is updated incrementally on every edit, so diagnostics stay accurate without lag or memory spikes.

### 🧠 Smart, Unity-Aware Code Intelligence
Semantic highlighting, inlay hints, signature help, CamelCase completion that learns from your choices, snippets, code cleanup, and Unity-specific analyzers that catch misspelled messages, `tag ==` comparisons, per-frame `GetComponent` calls and `?.` on `UnityEngine.Object` — each with a one-click fix.

### 🎮 Things Only an In-Editor IDE Can Do
See the live field values of the running instance at the end of each line, Console errors on the line that logged them, which scenes and prefabs use a script, test results next to test methods, and completion for tags, layers, scenes and animator states. Renaming a serialized field adds `[FormerlySerializedAs]` automatically.

### 🧭 Navigation & Search
`Ctrl+P` quick open with symbol, line and command prefixes, a command palette, project-wide Find & Replace in Files with regex, a Problems panel, Back/Forward navigation history, and a `Ctrl+Tab` recent-files switcher.

### 🔀 Integrated Git Client
Stage, commit, push, pull, branch, merge, rebase, stash and resolve conflicts in a GitHub Desktop-style window. Changed lines are marked in the editor gutter, minimap and file tree.

### 📝 Fuzzy Notes
An Obsidian-compatible Markdown workspace that lives inside your project: live preview editing, `[[wiki links]]` to notes, scripts, lines, assets and scene objects, a tasks board, graph view, daily notes and templates — all shared with your team through Git.

### 💻 Native Terminal
A real ConPTY-backed terminal with multiple tabs and shells, true terminal rendering, mouse support, clickable links and file paths, and themes. Modern TUI tools such as Claude Code run correctly, and sessions survive domain reloads.

### 🐞 Live State Tracker (Visual Debugging)
Say goodbye to `Debug.Log` console spam. Right-click any variable in your code to watch its values update in real time inside the dedicated Watch Panel.

### ⚙️ Compilation Control
Lock domain reloads so Unity compiles in the background without freezing the editor, then reload exactly when you are ready.

### 🤖 Workspace-Aware AI Assistant
Your built-in co-pilot understands your active project files. Ask questions, generate new classes, analyze compiler errors, and review diffs with accept/reject before applying changes.

### 🎯 Smart Drag & Drop
Drag prefabs, materials, textures, or hierarchy GameObjects directly into your C# scripts. FuzzyIDE generates serialized fields or `GetComponent` references without manual boilerplate typing.

---

## 2. Quick Setup & Navigation

### Accessing FuzzyIDE Windows
All FuzzyIDE windows are native Unity Editor windows that can be docked anywhere in your workspace. Open them from the top menu:

**`Window > Fuzzy Logic Labs > Fuzzy IDE`**

- **IDE Window:** The code editor with explorer, tabs, split view, minimap and status bar.
- **AI Assistant:** The integrated chat and code generation panel.
- **Fuzzy Notes:** The Markdown notes workspace.
- **Quick Scratchpad** (`Ctrl+Alt+N`): Capture a note from anywhere in the editor.
- **Live Watch:** Real-time variable monitoring during Play Mode.
- **Git Integration:** The source control window.
- **Native Terminal:** The embedded command line.
- **Welcome Window:** The start page with links to every tool.

See [Editor Windows & Docking](/docs/fuzzyide/guide/windows/) for details.

### Default Editor Setup
To open C# scripts in FuzzyIDE by default when double-clicking them in Unity:
1. Navigate to **Edit > Preferences > Fuzzy Logic Labs > Code IDE** (or **Unity > Preferences** on macOS).
2. In the **Behaviors** section, enable **Open Scripts in Fuzzy IDE Default**.

You can also right-click any file in the Project window and choose **Open in Fuzzy IDE**.

---

## 3. Documentation Sections

### Code Editor
- **[Toolbar & Core Navigation](/docs/fuzzyide/guide/toolbar/):** Explorer, split view, Git, compilation controls, search, and panels.
- **[Editor Windows & Docking](/docs/fuzzyide/guide/windows/):** Every FuzzyIDE window and how to dock it.
- **[Navigation & Search](/docs/fuzzyide/guide/navigation-search/):** Quick open, command palette, Find in Files, Problems, tabs, and status bar.
- **[Smart Code & Editing](/docs/fuzzyide/guide/smart-code/):** Analyzers, quick fixes, inlay hints, completion, snippets, and editing tools.
- **[Unity Integration](/docs/fuzzyide/guide/unity-integration/):** Inline live values, Console messages, asset usages, tests, and Unity string intelligence.
- **[Compilation & Domain Reload](/docs/fuzzyide/guide/compilation/):** Compilation policies, background compiles, and reload control.
- **[Context Menu & Quick Actions](/docs/fuzzyide/guide/context-menu/):** Right-click refactoring, notes, and live watch.
- **[Smart Drag & Drop](/docs/fuzzyide/guide/drag-drop/):** Drag-and-drop reference generation.
- **[Live Watch Tracker](/docs/fuzzyide/guide/live-watch/):** Real-time variable debugging.
- **[AI Assistant & Co-Pilot](/docs/fuzzyide/guide/ai-assistant/):** Workspace-aware AI assistance.

### Tools
- **[Git Integration](/docs/fuzzyide/guide/git/):** Changes, commits, branches, remotes, history, stashes, and conflicts.
- **[Fuzzy Notes](/docs/fuzzyide/guide/fuzzy-notes/):** Workspace, vaults, search, tasks, graph, daily notes, and templates.
- **[Writing in Fuzzy Notes](/docs/fuzzyide/guide/notes-editor/):** Markdown syntax, links, callouts, slash commands, and the editor.
- **[Notes ⇄ Unity & Code](/docs/fuzzyide/guide/notes-unity/):** Code links, gutter markers, asset links, Quick Scratchpad, and the Bug Tracker.
- **[Native Terminal](/docs/fuzzyide/guide/terminal/):** Shells, tabs, links, themes, and keyboard handling.

### Reference
- **[IDE Preferences & Settings](/docs/fuzzyide/guide/settings/):** Every option in the Preferences window.
- **[Keyboard Shortcuts](/docs/fuzzyide/guide/shortcuts/):** The complete shortcut cheat sheet.
- **[Core Classes & Architecture](/docs/fuzzyide/api/core-classes/):** The main classes and how they fit together.
- **[LiveStateTracker API](/docs/fuzzyide/api/live-state-tracker/):** Scripting API for runtime variable tracking.
