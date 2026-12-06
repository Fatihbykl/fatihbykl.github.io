---
title: Upgrading to 1.3
description: What changes when you update a project to Tensio 1.3, how existing ropes keep their 1.2 behavior, and how to upgrade them.
slug: docs/tensio/upgrading
---

Tensio 1.3 fixes several physics behaviors of 1.2. Some fixes change how a scene moves, so they are **opt-in per rope**: updating the package does not change your existing scenes.

---

## Behavior Version

Each `RopeController` stores a **behavior version**:

| Value | Physics | Who gets it |
| :--- | :--- | :--- |
| `0` | Tensio 1.2 | Ropes saved in scenes and prefabs before 1.3. |
| `1` | Tensio 1.3 | Ropes created in 1.3 (menu, Add Component, and from code). |

A rope with 1.2 behavior shows a **Tensio 1.2 physics** box at the top of its inspector.

## What the 1.3 Behavior Changes

* **Correct pull on pinned Rigidbodies.** A rope pinned to a non-kinematic Rigidbody now applies its full tension to the body. In 1.2 the pull was far too weak. **After upgrading, ropes pinned to dynamic bodies pull them much harder** — check those setups (body masses, Particle Mass, joints).
* **A body held by several pins** (of one rope or of several ropes) is coupled as one body.
* **The `RopeInteractionManager` no longer changes how a rope moves**, apart from its sub-step count: the same solver runs with and without a manager. In 1.2, ropes under a manager ignored their own Gravity (used `Physics.gravity`), used Compliance unscaled (much stretchier; chains were not rigid), had no two-way coupling, passed only the last sub-step's pin force to bodies, and static ropes were simulated. **After upgrading, ropes with Compliance > 0 under a manager become noticeably stiffer.**
* **Moving pin targets** are followed smoothly within the sub-steps, and the rope starts with its pinned particles on their targets (no jerk on the first frame).
* **Closed loops** are fully constrained (the closing segment no longer stretches).
* **LOD** measures distance from the rope's particles and freezes settled ropes instead of disabling them (see [LOD System](/docs/tensio/advanced/lod-system/)).

New features — Rope Links, Solver Iterations, Stretch Limit, LOD profiles — work best with the 1.3 behavior. Rope Links on 1.2 ropes log a warning.

---

## How to Upgrade

* **One rope or a selection:** select the ropes and click **Upgrade to 1.3 Behavior** (or **Upgrade N Ropes to 1.3 Behavior**) in the inspector.
* **A whole scene:** **Tools** > **Tensio** > **Upgrade All Ropes in Open Scenes to 1.3 Behavior**.
* **Prefabs:** open the prefab and upgrade its ropes there, so every instance follows.
* **From code:** `rope.BehaviorVersion = RopeController.CurrentBehaviorVersion;`

Upgrading is undoable and can be reverted by setting the version back to `0` from code.

### Ropes Created from Code

Ropes your scripts create with `AddComponent<RopeController>()` get the 1.3 behavior. To keep 1.2 physics for them, set this once at startup:

```csharp
RopeController.DefaultBehaviorVersionForNewRopes = 0;
```

Ropes instantiated from a prefab keep the prefab's version.

---

## Checklist

1. Update the package and open your scenes — nothing changes yet.
2. Upgrade one scene, press Play and compare:
   * Ropes pinned to dynamic Rigidbodies: does the body move as expected? Lower **Particle Mass** or raise the body's mass if the rope now pulls too hard.
   * Scenes with a `RopeInteractionManager`: sub-steps now come from the manager's **Sub Steps** for 1.3 ropes.
3. Replace hand-made long-cable workarounds with the **[Long Rope preset](/docs/tensio/advanced/long-ropes/)** and **[Rope Links](/docs/tensio/core-components/rope-link/)**.
4. Try a LOD profile on large scenes (**[LOD System](/docs/tensio/advanced/lod-system/)**).
