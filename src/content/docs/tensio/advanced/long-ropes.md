---
title: Long Ropes & Cables
description: Simulate cables with hundreds or thousands of particles — Solver Iterations, Stretch Limit, the Long Rope preset, and splitting into linked segments for per-segment LOD.
slug: docs/tensio/advanced/long-ropes
---

Long ropes (hundreds of particles: power lines, ship cables, winch lines, ziplines) behave differently from short ones. In a position-based solver, a correction travels about one particle per pass, so a 500-particle cable pulled at one end:

* **stretches** much more than its Compliance suggests, and
* lets the anchor at the other end feel the pull only after many frames.

Tensio 1.3 adds three tools for this.

---

## 1. Solver Iterations

**Physics ▸ Simulation Quality ▸ Solver Iterations** (`1` – `8`) runs the distance constraints several times per sub-step. Under load, a long rope stretches roughly in proportion to `1 / iterations`, and one extra pass costs much less than an extra sub-step.

## 2. Stretch Limit (long-range attachments)

**Stretch Limit** caps how far each particle can get from the nearest fixed pin: at most its rest distance along the rope times `(1 + Stretch Limit)`. With `0.05`, the rope can never stretch more than 5 % between the anchor and any particle, and the anchor feels a pull **immediately**, however long the rope is.

* Fixed pins are pins whose target has no Rigidbody or a kinematic one (Kinematic Coupling pins excluded). Ropes with no fixed pin are not affected.
* The limit also applies across **[Rope Links](/docs/tensio/core-components/rope-link/)**: a chain of linked segments is limited from the anchor at its far end.

## 3. Long Rope Preset

The **Long Rope Preset** button (Physics ▸ Simulation Quality) sets **Solver Iterations = 2** and **Stretch Limit = 0.05**. From code: `rope.ApplyLongRopePreset()`.

Measured on a 1 km, 2 000-particle rope pulled with 5–50 kN: the stretch stays near 5 % (instead of 4–42 %) and the anchor feels the pull at once, for about 12 % more simulation cost.

:::tip[Other settings for long ropes]
* Turn off **Enable Self Collision** if the cable cannot cross itself.
* Use a **Plane** or other proxy colliders instead of a Collision Mask.
* **Stretch Damping** calms the bungee-like bouncing along a taut cable without slowing its swing.
:::

---

## Splitting into Linked Segments

LOD works per rope: a 1 km cable is a single rope, so it is either fully simulated or fully frozen. Cut it into segments welded together with Rope Links and every segment gets its own level of detail, while the cable still behaves as one:

```csharp
// After the rope has started (e.g. in a coroutine after one FixedUpdate):
List<RopeController> segments = RopeLink.SplitIntoLinkedSegments(cable, 12);
```

* The segments have (nearly) equal length; the first one is the original rope.
* Pins, links and settings carry over; each segment gets the original's components (e.g. its `RopeLODController`).
* The segments render as one seamless tube.
* The rope must be running: split in Play Mode. In the editor, the rope's **Extras** tab has a **Split** button for testing in Play Mode.

In the editor you get the same result by drawing several ropes end to end and joining them with **Add Link** (see [Rope Links](/docs/tensio/core-components/rope-link/)) — this also lets you give each piece its own settings.

### LOD for Segmented Cables

Give the cable a `RopeLODController` with the **Long Rope** profile (before splitting, so every segment inherits it):

* segments stay visible as a line up to 400 m;
* settled segments beyond 150 m freeze;
* linked segments always run all their sub-steps, so tension keeps travelling through the cable;
* pulling the cable or its load wakes the frozen segments along the chain, and they freeze again once everything has settled.

Measured on a 1 km cable in 20 segments: 17 of 20 segments are frozen before a pull, and the result of the pull is the same as without LOD.

---

## Demo

Open **Tensio/Demos/Scenes/LinksAndLODScene**: the 200 m cable on the right is split into 12 linked segments at start. Drag the crate hanging from it and watch the frozen-segment count in the info panel.
