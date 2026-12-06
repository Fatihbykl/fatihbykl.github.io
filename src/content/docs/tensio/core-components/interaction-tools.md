---
title: Interaction Tools (Winch & Cutter)
description: Runtime mechanics for dynamic rope extension/retraction with RopeWinch and real-time mouse-based rope slicing with RopeCutter.
slug: docs/tensio/core-components/interaction-tools
---

Tensio includes production-ready interaction components allowing players or gameplay systems to manipulate ropes dynamically in real time.

---

## 1. Rope Winch

The `RopeWinch` component dynamically spools rope out or reels it in, accurately mimicking hoists, crane cables, elevator lifts, and motorized winches.

<video autoplay loop muted playsinline class="w-full rounded-xl border border-neutral-800 shadow-md my-4">
  <source src="/images/tensio/winch.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

### Parameters

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **Winch Speed** | `float` | `2.0` | Retraction/extension speed in meters per second. |
| **Min Length** | `float` | `0.5` | Minimum limit preventing negative lengths or solver compression crashes. |
| **Max Length** | `float` | `20.0` | Maximum cable length. Raised to the rope's length at start if the rope is longer. |
| **Extend Key** | `KeyCode` | `DownArrow` | Key that feeds cable out. |
| **Retract Key** | `KeyCode` | `UpArrow` | Key that reels cable in. |

:::note[Input System]
With the new Input System, the winch reads `DownArrow` / `S` for extending and `UpArrow` / `W` for retracting; other keys fall back to the arrows. To drive a winch from your own input, call `rope.SetCurrentLength()` or `rope.ChangeLength()` from a script.
:::

### Visual Synchronization

Instead of unnaturally stretching or compressing geometry, `RopeWinch` automatically scrolls the **UV Offset** (for tube meshes) or **Link Offset** (for chain links). This produces an authentic visual illusion of cable feeding continuously into or out of a reel mechanism.

---

## 2. Rope Cutter

The `RopeCutter` utility enables players to slice ropes dynamically during gameplay using mouse rays, laser cutters, or melee weapon sweeps.

<video autoplay loop muted playsinline class="w-full rounded-xl border border-neutral-800 shadow-md my-4">
  <source src="/images/tensio/cutter.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

### Usage

1. Add `RopeCutter` to any GameObject in the scene (it adds a `LineRenderer` for the slash trail).
2. Hold the mouse button and swipe across a rope. The cutter raycasts from `Camera.main` through the mouse position against every rope.

### Parameters

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **Mouse Button** | `int` | `0` | Mouse button that cuts (`0` left, `1` right, `2` middle). |
| **Max Distance** | `float` | `100.0` | Maximum camera raycast distance for targeting ropes. |
| **Visual Depth** | `float` | `10.0` | Distance from the camera at which the trail is drawn. |
| **Trail Length** | `int` | `10` | Number of points in the trail. |
| **Trail Width** | `float` | `0.1` | Width of the trail. |
| **Trail Color** | `Color` | `Red` | Color of the trail. |
| **Min Cut Interval** | `float` | `0.05` | Minimum time between two cuts (s). |

### How Slicing Works Internally

When a cut ray intersects a rope segment:
1. `RopeCutter` calls `ropeController.Split(segmentIndex, segmentFraction)`.
2. The original rope shrinks to retain particles before the cut point.
3. A brand new `RopeController` GameObject is instantiated on the fly to take ownership of particles after the cut point, inheriting identical physics and rendering materials.
4. Both severed halves swing and react independently according to their respective momentum.

Pieces shorter than **Min Cut Length** are not created, and pieces left without pins are handled by **Unpinned Debris Mode** (see [Rope Controller ▸ Breaking & Cutting](/docs/tensio/core-components/rope-controller/#breaking--cutting)). Rope Links follow the cut: a link stays on the piece that holds its particle.

### Cutting from Code

* `rope.Split(segmentIndex, fraction)` — cut at a point of a segment.
* `rope.SplitAtWorldPosition(worldPos)` — cut at the point closest to a world position (sword slashes, projectiles).
* `rope.Raycast(ray, out distance, out segmentIndex, out fraction)` — find where a ray hits the rope.
* Subscribe to `OnSplit` (this rope, the new rope, segment index) or `OnRopeCut` to react to a cut.
