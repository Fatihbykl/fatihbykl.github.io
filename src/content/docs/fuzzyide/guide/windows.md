---
title: "Editor Windows & Layout Docking"
description: "Access and dock the IDE Window, AI Assistant, Fuzzy Notes, Quick Scratchpad, Live Watch, Git Integration, Native Terminal, and Welcome windows within the Unity layout."
slug: docs/fuzzyide/guide/windows
---

FuzzyIDE provides several specialized windows to help you manage your workflow directly within the Unity Editor.

## Accessing the Windows

You can open all the tools provided by FuzzyIDE through the top menu in the Unity Editor:

**`Window > Fuzzy Logic Labs > Fuzzy IDE`**

| Window | Description | Shortcut |
|---|---|---|
| **IDE Window** | The main code editor: explorer, tabs, split view, minimap, Problems panel, and status bar. | – |
| **AI Assistant** | The AI chat and assistant panel for code generation and debugging. | – |
| **Fuzzy Notes** | The Obsidian-compatible Markdown notes workspace. See [Fuzzy Notes](/docs/fuzzyide/guide/fuzzy-notes/). | `Ctrl+Alt+M` (from the IDE) |
| **Quick Scratchpad** | A small window to capture a note – with optional editor context and a screenshot – from anywhere. | `Ctrl+Alt+N` |
| **Live Watch** | Real-time tracking of your variables during Play Mode. | – |
| **Git Integration** | The source control window. See [Git Integration](/docs/fuzzyide/guide/git/). | – |
| **Native Terminal** | The integrated terminal. See [Native Terminal](/docs/fuzzyide/guide/terminal/). | – |
| **Welcome Window** | The start page with quick links to every tool. | – |

## Opening Files

- **Double-click** a script in the Project window (with **Open Scripts in Fuzzy IDE Default** enabled in [Settings](/docs/fuzzyide/guide/settings/#behaviors)). Console errors and stack traces open at the right line too.
- Right-click any file in the Project window › **Open in Fuzzy IDE**.
- Use `Ctrl+P` inside the IDE window to open any file by name.

## Context Menus in Unity

FuzzyIDE also adds entries to Unity's own context menus:

- **Assets › Open in Fuzzy IDE**
- **Assets › Fuzzy Notes › Link in Note…** / **Show Notes**
- **GameObject › Fuzzy Notes › Link in Note…** / **Show Notes**

Assets and GameObjects that notes link to also show a **📝 N notes** button in the Inspector header.

## Docking and Layout

Since these tools are native Unity Editor windows, you can dock them anywhere in your Unity layout. Group them as tabs or place them side by side with your Scene and Game views for a seamless development experience.

The Live Watch and AI Assistant panels inside the IDE window can be detached into their own windows with the **↗** button. The IDE window remembers its open files, carets, and undo history across domain reloads.
