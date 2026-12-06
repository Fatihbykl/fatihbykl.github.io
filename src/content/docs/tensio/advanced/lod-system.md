---
title: Level of Detail (LOD) System
description: Draw distant ropes as lines or hide them, run fewer sub-steps for them and freeze settled ropes — with one-click profiles or per-level control.
slug: docs/tensio/advanced/lod-system
---

`RopeLODController` lowers the cost of ropes the player is not looking at closely. Per rope it decides, from the camera distance and visibility:

* **how the rope is drawn** — the `RopeRenderer` mesh, a cheap `LineRenderer`, or nothing;
* **how it is simulated** — with fewer sub-steps, or **frozen** once it has come to rest.

It uses Unity's `CullingGroup` API, so visibility and distance checks cost almost nothing.

<video autoplay loop muted playsinline class="w-full rounded-xl border border-neutral-800 shadow-md my-4">
  <source src="/images/tensio/lod.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

---

## Setup

Open the rope's **Extras** tab and enable **Level of Detail**, or add `RopeLODController` to the rope's GameObject. The line renderer for the middle level is created automatically.

The inspector shows:

* a **profile** selector;
* a **distance bar** with the three levels and the far zone (the Scene view draws matching rings around the rope; toggle them with **Show distances in Scene view**);
* a **table** with one row per level: *Drawn as*, *Physics*, *Sub-steps*;
* live status in Play Mode (distance, level, sub-steps, frozen or not).

---

## Levels

| Level | Range (Balanced profile) | Default drawing | Default physics |
| :--- | :--- | :--- | :--- |
| **0 · Near** | 0 – 10 m | Mesh | Simulate, 100 % sub-steps |
| **1 · Mid** | 10 – 40 m | Line | Simulate, 50 % sub-steps |
| **2 · Distant** | beyond 40 m, or outside the camera view | Hidden | Simulate, 25 % sub-steps |
| **Far zone** | beyond 100 m | (as its level) | Freeze when settled |

For each level you can choose:

* **Drawn as:** `Mesh`, `Line` or `Hidden`.
* **Physics:**
  * `Simulate` — runs with the level's sub-steps.
  * `Freeze When Settled` — keeps simulating until the rope (and every rope linked to it) has come to rest, then freezes it.
  * `Freeze` — freezes right away, even mid-swing. The cheapest option, for ropes that never need to move far away (e.g. ropes blowing in the wind).
* **Sub-steps:** absolute counts (`Absolute`, the 1.2 rule and the default of a new component) or a percentage of the rope's own sub-steps (`Percent Of Rope`, set by every profile). Under a `RopeInteractionManager`, "the rope's own sub-steps" are the manager's.

**Far Physics** overrides the level's physics beyond **Distance Suspend Physics**. Set the distance to infinity to disable the far zone.

---

## Profiles

| Profile | Mesh → Line | Line → Hidden | Freeze beyond | Sub-steps (near / mid / far) | Use it for |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Visual Only** | 10 m | 40 m | never | 100 / 100 / 100 % | Ropes whose physics must stay exact (gameplay ropes). |
| **Balanced** | 10 m | 40 m | 100 m | 100 / 50 / 25 % | Most scenes. |
| **Long Rope** | 60 m | 400 m | 150 m | 100 / 50 / 25 % | Long cables split into linked segments, large outdoor scenes. |
| **Custom** | — | — | — | — | Any hand-edited values (editing a value switches to Custom). |

From code: `lod.ApplyProfile(RopeLODController.LODProfile.Balanced)`.

---

## Freezing (1.3 ropes)

A frozen rope keeps its shape and stays visible as its level says, but costs no simulation. Linked ropes hang from it as from a fixed anchor.

* A rope freezes only once it has **settled**: average particle speed below **Settle Speed**, and link forces steady for **Wake Hold Time**.
* A rope pinned to a **dynamic Rigidbody** is never frozen (the body must keep its physics).
* A frozen rope **wakes** when a pin target moves more than **Wake Pin Distance**, or the force of an attached [Rope Link](/docs/tensio/core-components/rope-link/) changes by more than **Wake Link Force Change** (and **Wake Link Force Min** newtons). Waking spreads along linked ropes, so a pull on one end of a frozen chain wakes the whole chain.
* After waking, the rope stays simulated for **Wake Hold Time**.
* Ropes in a linked chain freeze only when **every** rope of the chain has settled.

| Parameter | Default | Description |
| :--- | :--- | :--- |
| **Settle Speed** | `0.05` m/s | Speed below which a rope counts as at rest. |
| **Wake Pin Distance** | `0.01` m | Pin movement that wakes a frozen rope. |
| **Wake Link Force Change** | `0.1` | Relative link-force change that wakes a frozen rope… |
| **Wake Link Force Min** | `10` N | …and the minimum absolute change. |
| **Wake Hold Time** | `2` s | Time a woken rope stays simulated; also how long link forces must be steady before freezing. |

---

## Other Settings

| Parameter | Default | Description |
| :--- | :--- | :--- |
| **High Quality Renderer** | auto | The rope's `RopeRenderer`. |
| **Low Quality Renderer** | auto | The `LineRenderer` used for the line level (created if empty). |
| **Bounds** | `Auto` | How distance is measured. `Auto`/`Particles`: a box around the rope's particles (1.3 ropes) — correct for long and horizontal ropes. `Transform Sphere`: the 1.2 rule. |
| **Check Interval** | `0.1` s | How often the controller re-evaluates. |

---

## Long Ropes

The LOD works per rope. A 1 km cable is one rope, so it is either fully simulated or fully frozen. Split it into linked segments and each segment gets its own level: far segments freeze, near ones stay live, and a pull still travels the whole cable. See **[Long Ropes](/docs/tensio/advanced/long-ropes/)**.

---

## Ropes with 1.2 Behavior

Ropes that still run 1.2 physics keep the 1.2 LOD rules exactly: absolute sub-step counts, transform-sphere bounds, and the rope is suspended (disabled) beyond the suspend distance instead of frozen.

---

## Scripting

```csharp
var lod = rope.GetComponent<RopeLODController>();
lod.ApplyProfile(RopeLODController.LODProfile.LongRope);

int level     = lod.CurrentLOD;        // 0 mesh, 1 line, 2 not drawn, 3 suspended/frozen
float dist    = lod.CurrentDistance;   // meters
bool frozen   = lod.IsPhysicsFrozen;   // frozen by this controller
int subSteps  = lod.CurrentSubSteps;   // sub-steps the rope runs now
var draw      = lod.DrawForLevel(1);   // Mesh / Line / Hidden
```

You can also freeze or wake a rope yourself with `rope.Freeze()` and `rope.Wake()`.
