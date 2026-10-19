---
title: "Writing in Fuzzy Notes"
description: "The Live Preview Markdown editor of Fuzzy Notes: syntax, wiki links, embeds, callouts, tasks, tables, code blocks, slash commands, and editing shortcuts."
slug: docs/fuzzyide/guide/notes-editor
---

Fuzzy Notes uses a single **Live Preview** editor: Markdown is rendered as you write, and only the line under the caret shows its raw syntax. Press `Ctrl+E` to switch a pane to **Reading view**, where the note cannot be edited by accident.

## Markdown Support

| Element | Syntax |
|---|---|
| Headings | `# H1` … `###### H6` – click the ▾ arrow next to a heading to fold its section |
| Bold / italic / both | `**bold**`, `*italic*`, `***both***` (also `__bold__`, `_italic_`) |
| Strikethrough | `~~text~~` |
| Inline code | `` `code` `` |
| Bullet / numbered lists | `- item`, `1. item` (nesting with indentation) |
| Tasks | `- [ ] open`, `- [/] in progress`, `- [x] done` |
| Quote | `> text` |
| Callout | `> [!tip] Title` |
| Table | `\| a \| b \|` rows with a `\| --- \| --- \|` separator |
| Code block | ```` ```csharp ```` … ```` ``` ```` |
| Divider | `---` |
| Image | `![[image.png]]` or `![alt](path.png)` |
| Tags | `#tag`, nested `#bug/ui` |
| Links | `[[Note]]`, `[label](https://…)` |

YAML front matter at the top of a note (`tags`, `aliases`, and your own fields) is shown as a **Properties** panel under the title and is always preserved when the note is saved.

## Links

Type `[[` to open link autocomplete with every note and script in the project.

| Link | Points to |
|---|---|
| `[[Note]]` | A note (by name; notes in the same vault win) |
| `[[Note\|label]]` | A note, displayed as *label* |
| `[[Note#Heading]]` | A heading inside a note |
| `[[Note#^block]]` | A block inside a note |
| `[[#Heading]]` | A heading in the current note |
| `[[PlayerMotor.cs]]` / `[[PlayerMotor.cs:42]]` | A script, or a line in it |
| `[[PlayerMotor.cs#Awake]]` | A method or type – follows the code when it moves |
| `[[asset:Assets/Prefabs/Player.prefab]]` | A project asset (also by GUID) |
| `[[go:GlobalObjectId…]]` | A GameObject in a scene |
| `[[commit:abc1234]]` | A Git commit |

- **Hover** a link to see a preview of the target.
- **Ctrl+click** a link to open it; **Alt+click** opens notes to the right.
- Right-click a link for **Open Link**, **Open Link to the Right**, and **Copy Link Target**.
- Links to notes that don't exist yet are drawn differently; open one to create the note.
- Renaming or moving a note updates every link that points to it.

See [Notes ⇄ Unity & Code](/docs/fuzzyide/guide/notes-unity/) for code, asset, and scene-object links.

### Embeds
`![[Other note]]` embeds another note's content in place. `![[image.png]]` embeds an image from the vault or project. Drag image files or Unity assets onto the window to insert them.

## Callouts

Callouts are Obsidian-style highlighted boxes:

```md
> [!warning] Save before building
> The build script overwrites the output folder.
```

Supported types (with their aliases): `note`, `info`, `abstract`/`summary`, `todo`, `tip`/`hint`/`important`, `success`/`check`/`done`, `question`/`help`/`faq`, `warning`/`caution`/`attention`, `failure`/`fail`/`missing`, `danger`/`error`, `bug`, `example`, `quote`/`cite`.

## Tasks

- Click a checkbox to cycle it: **open → in progress → done**.
- `Ctrl+Enter` toggles the task on the current line (or every selected line).
- All tasks appear on the [Tasks board](/docs/fuzzyide/guide/fuzzy-notes/#tasks-board) and can be searched with `task:todo`.

## Code Blocks

Fenced code blocks are syntax-highlighted for C#, JavaScript/TypeScript, shell/PowerShell, JSON, YAML, and more. Each block has a header with:

- **Copy** – copy the code to the clipboard.
- **Run** – for `sh`, `bash`, `powershell`, `ps1`, and other shell blocks: send the commands to the [Native Terminal](/docs/fuzzyide/guide/terminal/).

## Slash Commands

Type `/` at the start of a line to insert a block:

| Command | Inserts |
|---|---|
| Heading 1 / 2 / 3 | `#`, `##`, `###` |
| To-Do Task | `- [ ] ` |
| C# Code Block | A ```` ```csharp ```` block |
| Run in Terminal | A runnable ```` ```sh ```` block |
| Bullet List / Numbered List | `- ` / `1. ` |
| Quote | `> ` |
| Callout: Note / Tip / Warning / Bug | `> [!type] ` |
| Table | A 2-column table |
| Image | `![[ ]]` |
| Divider | `---` |
| Date / Timestamp | Today's date / the current date and time |

Type `#` to autocomplete existing tags.

## Context Menu

Right-click in the text for **Cut / Copy / Paste / Select All** and:

- **Format:** Strikethrough, Highlight, Inline Code
- **Paragraph:** Body, Bullet List, Numbered List, Quote
- **Insert:** Markdown Link, Callout, Table, Code Block, Runnable Shell Block, Divider, Template…
- **Extract Selection to New Note** – moves the selection into a new note and leaves a link behind.

The **⋯** menu in the note header has **Reading/Editing View**, **Bookmark**, **Find in Note**, **Find and Replace**, **Fold/Unfold All Sections**, **Show Outline**, **Show Backlinks**, **Appearance** (readable line length, formatting toolbar, zoom), **Copy Link to Note**, **Reveal in Files**, and **Reveal in File Explorer**.

## Editing Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl+B` / `Ctrl+I` | Bold / italic |
| `Ctrl+K` | Wrap the selection in a `[[link]]` |
| `Ctrl+Enter` | Toggle task |
| `Alt+↑` / `Alt+↓` | Move line(s) up / down |
| `Ctrl+D` | Duplicate line(s) |
| `Ctrl+Shift+L` | Delete line(s) |
| `Ctrl+F` | Find (and replace) in note |
| `Ctrl+E` | Toggle reading view |
| `Ctrl+=` / `Ctrl+-` / `Ctrl+0` | Zoom in / out / reset (also `Ctrl+wheel`) |

The title at the top of the page is editable – changing it renames the note file.
