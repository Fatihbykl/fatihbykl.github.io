---
title: "Fuzzy Notes"
description: "An Obsidian-compatible Markdown workspace inside Unity: vaults, split panes, search, bookmarks, tags, graph view, tasks board, daily notes, and templates."
slug: docs/fuzzyide/guide/fuzzy-notes
---

**Fuzzy Notes** is a knowledge base for your game that lives inside the Unity Editor. Notes are plain Markdown files, edited in place with Live Preview and fully compatible with Obsidian. Because the project vault is stored in your repository, design docs, bug lists, and TODOs travel with the code and are shared with your team through Git.

## Opening Fuzzy Notes

- **Menu:** `Window > Fuzzy Logic Labs > Fuzzy IDE > Fuzzy Notes`
- **Shortcut:** `Ctrl+Alt+M` from the code editor
- **Quick Scratchpad:** `Ctrl+Alt+N` anywhere in Unity (see [Notes ⇄ Unity & Code](/docs/fuzzyide/guide/notes-unity/#quick-scratchpad))

The first time you open it, a **Welcome to Fuzzy Notes** note is created with a short tour.

## Vaults

A vault is a folder of Markdown notes. Fuzzy Notes can load several at once:

| Vault | Location | Shared? |
|---|---|---|
| **Project vault** | `.fuzzynotes/` in the project root | Yes – commit it with the project. Always loaded. |
| **Personal vault** | `Documents/FuzzyNotes` by default (configurable) | No – notes that follow you across projects. Off by default. |
| **Attached vaults** | Any folder, e.g. an existing Obsidian vault | Whatever that folder is. |

Configure vaults in **Settings › General** (the gear at the bottom of the ribbon). Deleted notes go to the vault's `.trash` folder, and images and screenshots are saved in its `assets` folder.

:::tip[Safe with external editors]
Fuzzy Notes watches the files on disk. Changes made in Obsidian, VS Code, or by a `git pull` are picked up automatically, and if a note changes on disk while you have unsaved edits, a conflict window lets you choose which version to keep. YAML front matter is always preserved.
:::

## The Workspace

The window follows Obsidian's layout:

- **Ribbon** (far left): Toggle left sidebar, Open note, Search, Today's daily note, Graph view, Tasks board, New note from template, Command palette – and at the bottom, toggle right sidebar and Settings.
- **Left sidebar:** **Files**, **Search**, **Bookmarks**, and **Tags** panes.
- **Editor area:** Tabs and split panes (see [Writing in Fuzzy Notes](/docs/fuzzyide/guide/notes-editor/)).
- **Right sidebar:** **Outline**, **Backlinks**, and **Local graph** panes.

### Tabs & split panes
- Open several notes as tabs in each pane. `Ctrl+Tab` / `Ctrl+Shift+Tab` cycle through them, `Ctrl+W` closes the current tab.
- Split the active pane with `Ctrl+\` (right) or `Ctrl+Shift+\` (down). `` Ctrl+` `` moves focus to the next pane.
- **Alt+click** a note anywhere (explorer, search results, links, graph) to open it in a pane to the right.
- Each pane has its own Back/Forward history: `Alt+←` / `Alt+→`.
- The layout is restored when you reopen the window.

### Focus mode
Press `F11` to hide the ribbon and sidebars and keep only the editor.

## File Explorer

The **Files** pane shows every vault as a folder tree.

- **Click** to open, **Alt+click** to open to the right, **Ctrl/Shift+click** to select several notes.
- Drag notes and folders to move them. Links pointing at a renamed or moved note are updated automatically.
- Press `F2` to rename inline.
- Press `Del` to move the selected notes to the trash.
- Right-click a note for **Open**, **Open to the Right**, **Open Below**, **Rename**, **Move to…**, **Bookmark**, **Copy Link**, **Reveal in File Explorer**, and **Move to Trash**. Right-click a folder for **New Note Here**, **New Folder Here**, **Rename**, and **Move Folder to Trash**.
- The pane menu offers sort orders (file name, modified time, created time), **Open Markdown File…** (open any `.md` file from disk), **Scan Codebase for TODOs**, **Stamp Active Note with Git Branch**, **Undo Last Delete**, **Open Trash Folder**, **Reload Notes from Disk**, and **Open .fuzzynotes Folder in Explorer**.

## Quick Switcher & Command Palette

| Shortcut | Opens |
|---|---|
| `Ctrl+O` | **Quick switcher** – fuzzy search over all note names. Press Enter to open; if no note matches, a new one is created with that name. Start with `#` to jump to a heading of the current note. |
| `Ctrl+P` | **Command palette** – every Fuzzy Notes command, with recently used commands first and their shortcuts shown. |

Every action of Fuzzy Notes is a command, so anything in a menu or on the ribbon can also be run from the palette.

## Search

Open the **Search** pane with `Ctrl+Shift+F`. Results show every matching line with the term highlighted; click a line to jump to it. Search terms are combined with AND:

| Syntax | Matches |
|---|---|
| `word` | Notes containing the word |
| `"exact phrase"` | Notes containing the phrase |
| `-word` | Notes **not** containing the word |
| `tag:design` or `#design` | Notes with the tag (`-tag:x` excludes it) |
| `path:Design/` | Notes inside a folder |
| `file:player` | Notes whose file name contains the text |
| `vault:personal` | Notes in one vault (`project`, `personal`, or an attached vault) |
| `task:todo` | Notes with open tasks (also `task:done`, `task:doing`, `task:any`, or `has:todo`) |

Toggle **Match case** for case-sensitive words and phrases (operators are never case-sensitive). Use `Ctrl+F` inside a note to find (and replace) within it.

## Bookmarks, Tags & Backlinks

- **Bookmarks:** Pin important notes with the **Toggle bookmark** command; they are listed in the Bookmarks pane and float to the top of search results.
- **Tags:** The Tags pane lists every `#tag` and front-matter tag with its count. Click one to search for it. Nested tags like `#bug/ui` are supported.
- **Backlinks:** Shows every note that links to the current one, and **Unlinked mentions** – notes that mention its title without linking it.
- **Outline:** The heading structure of the current note. Click a heading to jump to it.

## Graph View

Press `Ctrl+G` (or the ribbon button) to open the global graph as a tab: every note is a node, every link an edge.

- Drag the background to pan, use the wheel to zoom, drag nodes to rearrange them.
- Hover a node to highlight its neighbours. Click it to open the note (**Ctrl/Alt+click** opens it to the right).
- The settings panel filters the graph by a search query and can show **tags**, **code/asset references**, **unresolved links**, and **orphans**. **Groups** color the notes that match a query. You can also tune node size, link thickness, and the layout forces.

The **Local graph** pane in the right sidebar shows just the current note and its neighbourhood, with an adjustable depth.

## Tasks Board

Every `- [ ]` checkbox in every note is tracked project-wide. Open the **Tasks** board from the ribbon (or the `Open tasks board` command) to see them as a Kanban board with **To do**, **In progress**, and **Done** columns.

- Move a task between columns with its buttons – the checkbox in the source note is updated (`[ ]`, `[/]`, `[x]`).
- **Add task** adds a new task to the active note; you can include `[[Script.cs:1]]` or `[[asset:...]]` links.
- Turn on the **code** toggle to add a live **Code TODOs** column with every `// TODO`, `FIXME`, `HACK`, and `BUG` comment from your scripts. Click a card to open the line in FuzzyIDE, or **Track in note** to copy it into a note as a linked task.

## Daily Notes & Templates

- `Ctrl+Alt+D` (or the ribbon calendar) opens today's daily note, creating it if needed. **Open yesterday's daily note** is in the command palette.
- Daily notes go into the **Daily** folder with the file name format `yyyy-MM-dd` by default. You can pick a template note to start each day from.
- Put template notes into the **Templates** folder. Use **Create note from template…** or **Insert template…** to use them.

Templates can contain these variables:

| Variable | Replaced with |
|---|---|
| `{{date}}` | Today's date |
| `{{date:dddd d MMMM}}` | Today's date in a custom .NET format |
| `{{time}}` | Current time |
| `{{title}}` | The new note's title |
| `{{branch}}` | Current Git branch |
| `{{scene}}` | Active Unity scene |
| `{{selection}}` | Selected text |
| `{{project}}` | Project name |

## Settings

Click the gear on the ribbon (or run **Open Fuzzy Notes settings**). Settings are stored per machine.

### General
- **Vaults:** Enable the personal vault and choose its folder; attach or remove external vaults.
- **Daily notes & templates:** Daily notes folder, file name date format, daily template, templates folder.
- Click **Apply and reload vaults** to apply the changes.

### Appearance
- **Font size** (60–200 %; also `Ctrl+wheel`, `Ctrl+=` / `Ctrl+-` / `Ctrl+0`).
- **Readable line length:** Limit text to a comfortable column instead of the full pane width.
- **Show inline title:** Show the note title as an editable heading at the top of the page.
- **Show formatting toolbar:** A toolbar above the editor (off by default – formatting is also in the right-click menu and the `/` commands).
- **Show ribbon**.
- **Custom accent color:** Otherwise the accent follows the IDE theme. Text, heading, and code colors always follow the IDE theme.

### Editor
- **Default view for new panes:** Editing view or Reading view (`Ctrl+E` toggles a pane).
- **Confirm note deletion:** Ask before moving notes to the trash. When off, a notice with **Undo** appears instead.

### Hotkeys
Every Fuzzy Notes shortcut can be changed here. Click a shortcut, press the new keys (Esc cancels), or restore the default. Conflicts with other shortcuts are shown. Shortcuts are shared with the Code IDE keybindings.

See [Keyboard Shortcuts](/docs/fuzzyide/guide/shortcuts/#fuzzy-notes) for the full list.
