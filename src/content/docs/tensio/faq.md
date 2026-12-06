---
title: Frequently Asked Questions (FAQ)
description: Troubleshooting common physics jitter, collision tunneling, performance tuning, mobile optimization, and interaction questions.
slug: docs/tensio/faq
---

Here are solutions to the most common questions encountered when simulating ropes and chains with Tensio.

---

## ⚛️ Physics & Simulation

<details>
<summary><strong>Why is my rope vibrating or jittering?</strong></summary>

* **Root Cause:** Extremely low compliance (`Compliance = 0.0`) combined with few solver iterations (`SubSteps < 6`) or massive mass ratios can introduce numerical oscillation.
* **Resolution:**
  1. Increase **Sub Steps** from `8` to `12` or `16` in `Physics Settings`.
  2. Add a microscopic amount of compliance (e.g. `0.0001`) instead of absolute zero.
  3. Ensure that pinned GameObjects are updated during `FixedUpdate()` rather than `Update()`.
  4. If the rope bounces *along* its length (bungee effect) under a load, raise **Stretch Damping** instead of Linear Damping.
</details>

<details>
<summary><strong>My rope passes through objects without colliding. Why?</strong></summary>

* **Root Cause:** Fast movement (tunneling), insufficient particle radius, or layer mask exclusion.
* **Resolution:**
  1. Verify the collider's layer is checked in `RopeController` > **Collision Mask**.
  2. Slightly increase **Particle Radius** in `Physics Settings`.
  3. For critical obstacles (poles, characters, boxes), use Tensio's **[Proxy Colliders](/docs/tensio/advanced/collision-system/)** (`RopeBoxProxy`, `RopeCapsuleProxy`), which are mathematically immune to tunneling.
</details>

<details>
<summary><strong>How do I make the rope completely rigid like a steel rod or pipe?</strong></summary>

* Set **Compliance** to `0.0` and increase **Sub Steps** to `16`.
* Note that XPBD is specifically tuned for flexible dynamic bodies. For completely immovable steel bars, Unity's standard Rigidbody joints or kinematic colliders may be more suitable.
</details>

---

## ⚡ Performance & Mobile

<details>
<summary><strong>I have hundreds of ropes and framerates are dropping. What should I optimize?</strong></summary>

1. **Enable Batching:** Check **Use Batching** on all `RopeRenderer` and `RopeChainRenderer` components. This collapses hundreds of draw calls into single batches.
2. **Add `RopeLODController`:** This provides the single highest performance gain: pick the **Balanced** profile to draw distant ropes as lines, hide them further away, run fewer sub-steps and freeze settled ropes. See [LOD System](/docs/tensio/advanced/lod-system/).
3. **Tune Particle Counts:** Background cables typically look great with only `8 – 12` particles rather than `40`.
</details>

<details>
<summary><strong>Does Tensio work on Mobile (iOS / Android) and standalone VR (Quest)?</strong></summary>

* **Yes.** Because the core XPBD constraint solver is multi-threaded and compiled using Unity's **Burst Compiler**, it runs with 0B GC allocation natively on ARM64 architectures.
* Recommended mobile settings: Keep `Particle Count` between `15 – 25`, use Proxy Colliders, and enable `RopeLODController`.
</details>

---

## 🎮 Gameplay & Interaction

<details>
<summary><strong>Can I attach a rope to a moving character or Ragdoll?</strong></summary>

* **Yes.** Call `rope.PinParticle(index, characterBoneTransform, contactPoint)`.
* If the attached GameObject has a `Rigidbody`, Tensio automatically calculates reciprocal forces, allowing players to swing, climb, or pull attached objects.
</details>

<details>
<summary><strong>How do I tether two separate objects together?</strong></summary>

* Pin index `0` to Object A using `rope.PinParticle(0, objectA.transform, objectA.transform.position)`.
* Pin index `ParticleCount - 1` to Object B using `rope.PinParticle(rope.ParticleCount - 1, objectB.transform, objectB.transform.position)`.
* The rope will physically constrain the distance between both objects according to its resting length.
</details>

<details>
<summary><strong>How do I connect two ropes, or hang a rope from the middle of another?</strong></summary>

* Use a **[Rope Link](/docs/tensio/core-components/rope-link/)**: **Rope Controller ▸ Extras ▸ Add Link**, or `RopeLink.Connect(ropeA, particleA, ropeB, particleB)` from code. Any particle can be linked, and links can break above a force.
</details>

<details>
<summary><strong>My long cable stretches too much / the anchor reacts late.</strong></summary>

* Click **Long Rope Preset** (Physics ▸ Simulation Quality): it raises Solver Iterations to `2` and sets Stretch Limit to `5 %`. See **[Long Ropes](/docs/tensio/advanced/long-ropes/)**.
</details>

<details>
<summary><strong>After updating to 1.3, a rope pulls my Rigidbody much harder.</strong></summary>

* That rope was upgraded to the 1.3 behavior, which applies the real rope tension to pinned bodies (1.2 applied far too little). Lower **Particle Mass**, raise the body mass, or keep the rope on 1.2 behavior. See **[Upgrading to 1.3](/docs/tensio/upgrading/)**.
</details>

---

## 🎨 Visuals & Rendering

<details>
<summary><strong>The rope texture appears stretched when winching. How do I fix it?</strong></summary>

* `RopeWinch` already shifts the **UV Offset** (and `LinkOffset` on chains) as it reels, so the texture slides with the cable. When you change the length from your own code, adjust **UV Offset** by the same amount times **Texture Tiling**.
</details>

<details>
<summary><strong>Can I save or bake the dynamic rope mesh into a permanent asset?</strong></summary>

* **Yes.** Click **Bake Mesh** in **Rope Controller ▸ General** (or **Bake to Static Mesh** in the Scene view toolbar) after the rope has run: Tensio saves the mesh as an asset and creates a prefab. From code, `RopeRenderer.BakeMesh()` / `RopeChainRenderer.BakeMesh()` return a mesh you can save with `AssetDatabase.CreateAsset`.
</details>
