---
title: Release Notes
description: What changed in each Tensio version, from 1.1 to 1.3.
slug: docs/tensio/release-notes
---

## 1.3.0 — Rope Links & Long Ropes

:::caution[Read before updating]
Existing ropes keep their 1.2 physics until you upgrade them. See **[Upgrading to 1.3](/docs/tensio/upgrading/)**.
:::

### New

* **[Rope Links](/docs/tensio/core-components/rope-link/)** — weld or connect ropes particle to particle (Weld / Distance modes, compliance, bending continuity, Break Force with `OnBreak` and rejoining). Build cables from segments, Y-ropes, nets, bridges and breakable joints. Edit links inline in **Rope Controller ▸ Extras ▸ Add Link**.
* **Seamless joints** — ropes welded end to end render as one tube: no kink, no caps, continuous texture and twist.
* **[Long ropes](/docs/tensio/advanced/long-ropes/)** — **Solver Iterations**, **Stretch Limit** (long-range attachments, also across links) and the **Long Rope preset**. `RopeLink.SplitIntoLinkedSegments()` cuts a running rope into welded segments.
* **[LOD](/docs/tensio/advanced/lod-system/) rework** — profiles (Visual Only, Balanced, Long Rope), per-level drawing (Mesh / Line / Hidden) and physics (Simulate / Freeze When Settled / Freeze), sub-steps as a percentage of the rope's, a new inspector with a distance bar and Scene view rings. 1.3 ropes freeze once settled instead of being disabled, wake when pulled or when a pin moves, and measure distance from their particles.
* **Stretch Damping** — damps bouncing along a taut rope without slowing its swing.
* **Enable Self Collision** — can now be turned off for long ropes.
* **[Custom Constraints](/docs/tensio/advanced/custom-constraints/)** — the `IRopeConstraint` API to solve your own constraints in lockstep with the ropes.
* `RopeController.Freeze()` / `Wake()`, `OnSplit`, `SplitAtParticle()`, `BehaviorVersion`.
* **New demo:** *LinksAndLODScene* — welded cable, Y-rope, breakable joint, LOD row and a 200 m segmented cable, with a kinematic first-person controller and crosshair dragging.
* **Length** field with **Fit** and **Scale** buttons; spline changes update the rope immediately.

### Fixed (1.3 behavior)

* Ropes pinned to dynamic Rigidbodies now pull them with their real tension (it was about 500 times too weak), follow the body without lag, and do not jerk it on the first frame.
* Bodies held by several pins are solved as one body (no more exploding bridge planks).
* Ropes behave the same with and without a `RopeInteractionManager` (gravity, compliance, two-way coupling, pin forces, static ropes, moving pin targets, render interpolation).
* Closed loops are fully constrained.

### Fixed (all ropes)

* Large ropes no longer corrupt their mesh (32-bit indices).
* Pin forces go to the right body on ropes with mixed pin types; a pin without a target no longer pulls particle 0 to the origin.
* No per-frame reallocation of pin and collider buffers.
* Changing the particle count keeps the rope's shape; spline bounds and pin fixes.

### API changes

* `RopeRenderer.GetIndices()` returns `NativeArray<int>` (was 16-bit).
* `RopeInteractionManager.SubSteps` replaces the ropes' own Sub Steps for 1.3 ropes it drives.

---

## 1.2.3

* Material validation: clear errors and inspector warnings when a renderer has no material; no more safety-handle errors under batching.
* Ropes initialize their control points automatically and anchor the first pin to the GameObject.
* **Focus Pins** and **Snap to GameObject** / **Move GameObject to Rope** actions.
* **GameObject** > **Tensio** > **Elastic Rope** / **Chain Rope** create ready-to-use ropes.
* Unity 6 compatibility fixes.

## 1.2.2

* **Two-way coupling** with proxy colliders: Rigidbodies hit by the rope are pushed back.

## 1.2.1

* Support for **Enter Play Mode Options** (no domain reload).
* Unity 2022.3 compatibility fixes.
* Improved multi-strand geometry.

## 1.2

* **Render interpolation** between physics steps for smooth motion at high frame rates.
* **Twist**: turns per meter, offset, animated speed, stretch-reactive twist; explicit mesh tangents for normal maps.
* **Multi-strand (braided) geometry**.
* **Debris management** for cut pieces (shrink and destroy, or convert to Rigidbody), **Min Cut Length**, cutting at a world position.
* The `RopeInteractionManager` is created automatically when inter-rope collision is enabled in the editor.
* More stable inter-rope collision.

## 1.1

* **[Unity Splines](/docs/tensio/advanced/splines/)** as a rope shape source (optional package).
* **Bake to static mesh** (asset and prefab).
* Bending stiffness (angular constraints), linear damping, collision restitution and Coulomb friction, mass scaling for hanging chains, improved warm-up.
* **Follow First Particle**.
* Welcome window, public API demo scene, improved audio.
* Demos support both the old Input Manager and the new Input System.
