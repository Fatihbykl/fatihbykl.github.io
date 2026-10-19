---
title: "IDE Preferences & Settings"
description: "Configure the editor, themes, behaviors, smart code, Unity integration, compilation, keybindings, and the AI Assistant – plus where Git, Fuzzy Notes, and terminal settings live."
slug: docs/fuzzyide/guide/settings
---

FuzzyIDE provides an extensive settings panel built directly into Unity's Preferences window. Open it from **Edit > Preferences > Fuzzy Logic Labs > Code IDE** (or **Unity > Settings** on macOS), or run **Preferences: Fuzzy IDE Settings** from the command palette (`Ctrl+Shift+P`).

Settings are stored per user in `EditorPrefs` and apply immediately. The panel is divided into eight sections:

## Editor
Text rendering and layout of the code viewer.
- **Font Family:** Select your coding font. Bundled fonts: JetBrains Mono (default), Cascadia Code, Fira Code, Hack, IBM Plex Mono, Inconsolata, Source Code Pro, and Anonymous Pro.
- **Font Size:** The base size of the text (default `14`). `Ctrl+=` / `Ctrl+-` / `Ctrl+0` or `Ctrl+wheel` zoom on top of it.
- **Line Height Spacing:** The vertical gap between lines (default `1.6`).
- **Tab Width:** The number of spaces a tab represents (default `4`).

## Theme
Customize the colors of the IDE.
- **Theme Preset:** `Dark` (default), `Light`, `Monokai`, `HighContrast`, `DarkPlus` (VS Code Dark+), `RiderDark`, `OneDark`, and `SolarizedDark`. Changing any color switches the preset to `Custom`.
- **Import VS Code Theme…:** Load a VS Code color theme `.json`; its colors and token scopes are mapped to the editor.
- **Export…:** Save the current colors as a VS Code-compatible theme file.
- **UI colors:** Background, Gutter Background, Active Line Background, Selection Highlight, Caret Color, Default Text, UI Border, UI Popup Background.
- **Syntax highlighting:** Keyword, Method, Variable, String, Comment, Type, Field, Property, Parameter, Number, Unity Message, and Inlay Hint.

The Fuzzy Notes editor uses the same theme for its text, heading, and code colors.

## Behaviors
How the IDE reacts to your input.
- **Double-Tap Shift Threshold (s):** The maximum time between two Shift presses to count as a double tap.
- **Auto-close Brackets:** Inserts the closing `}`, `)`, `]` or quote when you type the opening one.
- **Open Scripts in Fuzzy IDE Default:** Double-clicking a C# script (or a Console error) in Unity opens it in FuzzyIDE instead of an external editor.
- **Smart Drag & Drop:** `ContextMenu` (asks which reference to create) or `AutoAssign` (creates a serialized, auto-assigned field). See [Smart Drag & Drop](/docs/fuzzyide/guide/drag-drop/).
- **Minimap Visible:** Shows the code minimap on the right edge.
- **Scroll Speed Multiplier:** How fast the mouse wheel scrolls.
- **Highlight Matching Brackets:** Highlights the bracket pair at the caret.
- **Highlight Word Occurrences:** Highlights other occurrences of the word under the caret.
- **Show Indent Guides:** Draws vertical indentation lines.
- **Insert Final Newline on Save:** Adds a newline at the end of files that don't have one (files that already end with one always keep it).

## Smart Code
Roslyn-based code intelligence. See [Smart Code & Editing](/docs/fuzzyide/guide/smart-code/).
- **Unity Analyzers (FZU010-015):** Empty or misspelled Unity messages, wrong message signatures, `tag ==` comparisons, per-frame lookups, and `?.` on Unity objects.
- **Inlay Hints: Parameter Names:** Shows parameter names in method calls.
- **Inlay Hints: var Types:** Shows the inferred type after `var`.
- **Semantic Highlighting:** Colors fields, parameters, locals, properties, Unity messages, and numbers separately.
- **CamelCase Completion Matching:** `gcp` matches `GetComponentInParent`.
- **Learn Completion Ranking:** Ranks the completions you accept first next time.

## Unity Integration
Features that use the running editor. See [Unity Integration](/docs/fuzzyide/guide/unity-integration/).
- **Inline Live Values (Play Mode / Selection):** Field and auto-property values of the script's live instance at the end of the line.
- **Inline Console Messages:** Errors and warnings at the line that logged them.
- **Include Debug.Log Messages:** Also show regular logs inline.
- **Add [FormerlySerializedAs] on Field Rename:** Keeps Inspector data when you rename a serialized field.
- **Tag / Layer / Scene String Completion & Validation:** Completion and FZU001 warnings for Unity name strings.
- **Asset & UnityEvent Usage Hints:** "Used in N assets" and UnityEvent references on classes and methods.

## Compilation
When Unity compiles and reloads. See [Compilation & Domain Reload](/docs/fuzzyide/guide/compilation/).
- **Compilation Policy:** `Unity Default` or `Lock Domain Reload` (default).
- **Compile on Save (Ctrl+S):** Start a compile whenever you save.
- **Defer Script Creation (No Reload on New File):** Creating a script doesn't trigger an import and compile right away.
- **Fast Play Mode (Disable Domain Reload):** Enables Unity's Enter Play Mode Options without domain and scene reload.

## Keybindings
Remap every IDE and Fuzzy Notes shortcut.
- Each action has a **modifier** field (Ctrl, Shift, Alt, Command) and a **key** field. `Ctrl` and `Cmd` are treated the same, so bindings work on Windows and macOS.
- Use **Reset to Defaults** to restore the original layout.
- Fuzzy Notes has a friendlier shortcut recorder in its own settings (**Settings › Hotkeys**); both edit the same bindings.

See [Keyboard Shortcuts](/docs/fuzzyide/guide/shortcuts/) for every default.

## AI Assistant
Configure the integrated AI co-pilot.
- **Active Provider:** `OpenAI`, `Gemini`, or `Claude`.
- **API Key:** The key for the selected provider.

:::caution
API keys are stored locally in Unity's `EditorPrefs` on your machine. They are never written into the project.
:::

---

## Settings in Other Places

| Tool | Where | Options |
|---|---|---|
| **Git** | Git window › Current Repository menu | Pull strategy (Merge, Rebase, Fast-forward only), Auto Fetch interval, remotes. See [Git Integration](/docs/fuzzyide/guide/git/#current-repository). |
| **Fuzzy Notes** | Fuzzy Notes › gear on the ribbon | Vaults, daily notes, templates, appearance, editor behavior, hotkeys. See [Fuzzy Notes](/docs/fuzzyide/guide/fuzzy-notes/#settings). |
| **Terminal** | Right-click in the terminal › Appearance | Theme, Crisp Text. Font size with `Ctrl+=` / `Ctrl+-` / `Ctrl+0`. See [Native Terminal](/docs/fuzzyide/guide/terminal/#context-menu). |
| **Snippets** | Command palette › Open: Snippets File | `UserSettings/FuzzyIDE/snippets.json` in VS Code format. See [Snippets](/docs/fuzzyide/guide/smart-code/#snippets). |
