---
title: "Live Watch Tracker"
description: "Inspect and monitor variable values in real-time during Play Mode without console log spam."
slug: docs/fuzzyide/guide/live-watch
---

The **Live Watch Tracker** allows you to inspect variable values in real-time while your Unity game is in Play Mode, without pausing or cluttering the Console with `Debug.Log`.

![Watch Live Panel](/images/fuzzyide/watch_live.png)

## Getting Started
1. Click the **Toggle Watch & Diagnostics Panel** button (debugger icon) on the toolbar.
2. In your code, right-click a variable and choose **Watch Live**. FuzzyIDE inserts a small `LiveStateTracker.Track(...)` call after it.
3. Enter Play Mode. The panel continuously updates with the latest values of your tracked variables.

![Watch Live Code](/images/fuzzyide/watch_live_code.png)

## Managing Watches
- Click the **X** next to a watch (*Unsubscribe & Remove Tracking Code*) or right-click the variable › **Remove from Live Watch** to remove it – the inserted tracking code is removed too.
- Click **↗** to detach the panel into its own window, or open it directly from `Window > Fuzzy Logic Labs > Fuzzy IDE > Live Watch`.

## Live Watch vs. Inline Live Values
FuzzyIDE has two complementary ways to see runtime values:

| | Live Watch | [Inline Live Values](/docs/fuzzyide/guide/unity-integration/#inline-live-values) |
|---|---|---|
| What | Any variable, including locals inside methods | Fields and auto-properties of a component |
| How | Inserts a tracking call into your code | Reads the live instance – no code changes |
| Where | Watch panel | At the end of the field's line |

For tracking values from your own code, see the [LiveStateTracker API](/docs/fuzzyide/api/live-state-tracker/).
