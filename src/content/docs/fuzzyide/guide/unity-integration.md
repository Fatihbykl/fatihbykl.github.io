---
title: "Unity Integration"
description: "Features only an in-editor IDE can offer: inline live values of running instances, Console messages on the line that logged them, asset and UnityEvent usages, inline test results, and Unity string intelligence."
slug: docs/fuzzyide/guide/unity-integration
---

Because FuzzyIDE runs inside the Unity Editor, it can show information that an external IDE can't see. These hints appear at the **end of the line** they belong to. Click a hint to see its actions.

All of them can be turned on or off in **Preferences › Fuzzy Logic Labs › Code IDE › Unity Integration**.

## Inline Live Values

While a script's component exists in the scene, FuzzyIDE shows the **current values** of its fields and auto-properties at the end of their declarations – in Play Mode they update live.

- The class line shows which instance the values come from: `◆ Player`, `◆ Enemy (2/5)` when there are several, or `◆ Player (selected)` when you have selected a GameObject with that component.
- Click the hint to **Show Values Of** another instance, or **Select** the object in the Hierarchy.
- Values are read without running your code (property getters are never called), so this is always safe.

For values that change inside methods, use [Live Watch](/docs/fuzzyide/guide/live-watch/).

## Inline Console Messages

Errors, warnings, and (optionally) `Debug.Log` messages are shown at the end of the line that produced them, so you see *where* a message came from without opening the Console.

Click a message for **Copy Message and Stack Trace**, **Open Console**, or **Clear Inline Console Messages**. Turn off **Include Debug.Log Messages** to show only warnings and errors.

## Asset & UnityEvent Usages

Classes and methods show where they are used outside of code:

- A `MonoBehaviour` or `ScriptableObject` class shows in how many **scenes, prefabs, and assets** it is used.
- Methods that are wired to a **UnityEvent** (for example a Button's *On Click*) show that reference – so you know a method that seems unused is called from the Inspector.

## Inline Test Results

In test scripts (NUnit / Unity Test Framework, `[Test]`, `[UnityTest]`, `[TestCase]`), each test shows its last result: passed, failed, ◌ running…, or ⊘ skipped.

Click the hint to **Run** the test, **Run All Tests in** the fixture, **Copy Failure** (message and stack trace), or **Open Test Runner**.

## Unity String Intelligence

String literals passed to Unity APIs are checked against your project:

- **Tags:** `CompareTag`, `.tag`, `FindWithTag`, `FindGameObjectsWithTag`
- **Layers and sorting layers:** `LayerMask.NameToLayer`, `LayerMask.GetMask`, `sortingLayerName`, `SortingLayer.NameToID`
- **Scenes:** `SceneManager.LoadScene`, `LoadSceneAsync`, `UnloadSceneAsync`, `GetSceneByName` (checked against the enabled scenes in Build Settings)
- **Animator states and parameters:** `Play`, `CrossFade`, `SetTrigger`, `SetBool`, `SetFloat`, `SetInteger`, `Animator.StringToHash`, …
- **Input axes and buttons:** `Input.GetAxis`, `GetAxisRaw`, `GetButton`, `GetButtonDown`, `GetButtonUp`
- **Resources paths and shaders:** `Resources.Load`, `LoadAll`, `LoadAsync`, `Shader.Find`

You get completion for the names that exist, and an **FZU001** warning when a name doesn't exist (for example a typo in a tag, or a scene that isn't enabled in Build Settings).

## Safe Field Renames

Renaming a serialized field with **Semantic Rename** (`F2`) automatically adds `[FormerlySerializedAs("oldName")]`, so the values already set in the Inspector on prefabs and scenes are kept.

## Script Templates

**New C# Script…** in the explorer creates the class inside the `rootNamespace` of the assembly definition that the folder belongs to.

## Other Integrations

- Double-clicking a script, a Console error, or a stack trace line opens it in FuzzyIDE when **Open Scripts in Fuzzy IDE Default** is on.
- [Smart Drag & Drop](/docs/fuzzyide/guide/drag-drop/) creates references from assets and GameObjects.
- [Fuzzy Notes](/docs/fuzzyide/guide/notes-unity/) links notes to scripts, lines, assets, and scene objects.
- [Compilation control](/docs/fuzzyide/guide/compilation/) decides when Unity reloads your code.
