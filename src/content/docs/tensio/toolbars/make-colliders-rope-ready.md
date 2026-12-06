---
title: Make Colliders Rope-Ready
description: One-click editor utility to convert standard Unity primitive colliders into analytical Burst-compiled Proxy Colliders.
slug: docs/tensio/toolbars/make-colliders-rope-ready
---

Tensio includes automated editor utilities to accelerate scene setup and ensure colliders are optimized for high-performance physics interaction.

---

## Menu Location

Navigate to **Tools** > **Tensio** > **Make Colliders Rope-Ready** in the top menu bar of the Unity Editor.

---

## How to Use

1. In the Hierarchy or Scene View, select one or more GameObjects equipped with standard Unity colliders (`BoxCollider`, `SphereCollider`, `CapsuleCollider`, or a `MeshCollider` on a plane).
2. Run **Tools** > **Tensio** > **Make Colliders Rope-Ready**.

<video autoplay loop muted playsinline class="w-full rounded-xl border border-neutral-800 shadow-md my-4">
  <source src="/images/tensio/make_colliders_rope_ready.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

---

## What It Does

The utility processes the selected GameObjects (not their children — select those too if needed):
* Identifies existing primitive colliders (`BoxCollider`, `SphereCollider`, `CapsuleCollider`).
* Automatically attaches the matching analytical proxy component (`RopeBoxProxy`, `RopeSphereProxy`, `RopeCapsuleProxy`) without removing or affecting the original collider.
* Adds a `RopePlaneProxy` (an infinite plane) to a `MeshCollider` whose mesh or GameObject name contains *Plane*, *Quad* or *Floor* — ideal for ground under long ropes.
* Skips components that are already present, and logs what it added. The change is undoable.
* Registers these primitives with Tensio's **Proxy Collision System**.

:::tip[Performance Advantage]
Proxy Colliders evaluate distance and penetration natively inside Burst jobs using pure mathematical Signed Distance Fields (SDFs). They are **up to 10x faster** than standard `Physics.SphereCast` ray tests and completely eliminate surface snagging and tunneling!
:::
