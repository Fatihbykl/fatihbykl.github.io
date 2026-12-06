---
title: Rope Renderer
description: Procedural tube mesh along Catmull-Rom splines — single or braided strands, twist, UV tiling, stress feedback, batching and seamless joints between linked ropes.
slug: docs/tensio/core-components/rope-renderer
---

The `RopeRenderer` turns the rope's particles into a smooth 3D tube every frame. It interpolates the particles with Catmull-Rom splines and builds the mesh in Burst jobs, with no GC allocation.

<video autoplay loop muted playsinline class="w-full rounded-xl border border-neutral-800 shadow-md my-4">
  <source src="/images/tensio/rope_renderer.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

---

## Usage

Add `RopeRenderer` to the GameObject that has the `RopeController` (or create the rope with **GameObject** > **Tensio** > **Elastic Rope**, which sets everything up). It requires a `MeshFilter` and a `MeshRenderer`.

If no material is assigned, the inspector shows a warning with an **Assign Default Rope Material** button, and the console logs an error at runtime.

---

## Parameter Reference

### 1. Mesh Settings

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **Geometry Type** | `RopeGeometryType` | `Single` | `Single` tube, or `MultiStrand`: several braided strands. |
| **Radius** | `float` | `0.1` | Tube radius in meters (`0.01` – `1`). |
| **Tube Segments** | `int` | `8` | Vertices around the tube (`3` – `32`). |
| **Mesh Resolution** | `int` | `4` | Rings between two particles (`1` – `20`). Higher values give smoother curves. |

### 2. Multi-Strand Settings

Used when **Geometry Type** is `MultiStrand`. Combine with **Turns Per Meter** to braid the strands.

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **Strand Count** | `int` | `3` | Number of strands (`1` – `8`). |
| **Strand Offset** | `float` | `0.05` | Distance of each strand from the rope's center line. |
| **Strand Radius** | `float` | `0.04` | Radius of each strand. |

### 3. UV Settings

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **Texture Tiling** | `float` | `1` | Texture repeats per meter of rope. |
| **UV Offset** | `float` | `0` | Shifts the texture along the rope. `RopeWinch` scrolls it so the texture moves with the cable. |
| **Close Ends** | `bool` | `true` | Adds caps at both ends. Ends joined to another rope by a Rope Link get no cap (see below). |
| **Use Batching** | `bool` | `true` | Draws the rope through the shared `RopeBatchManager` (see [Rendering Optimization](/docs/tensio/advanced/rendering-optimization/)). |

### 4. Rendering

| Parameter | Type | Description |
| :--- | :--- | :--- |
| **Rope Material** | `Material` | Any URP, HDRP or Built-in material. The mesh has normals, tangents and UV0, so normal maps work. |

### 5. Twist Settings

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **Turns Per Meter** | `float` | `0` | Visual twist of the texture or strands along the rope. |
| **Twist Offset** | `float` | `0` | Constant rotation of the twist (turns). |
| **Twist Speed** | `float` | `0` | Animates the twist (turns per second), e.g. for a spinning cable. |
| **Stretch Reactive Twist** | `bool` | `false` | The twist loosens as the rope stretches. |
| **Visual Max Stretch Ratio** | `float` | `1.5` | Stretch at which the reactive twist reaches its minimum (when the rope has no Break On Stretch ratio). |
| **Min Twist Scale** | `float` | `0.5` | Twist multiplier at that stretch. |

---

## Dynamic Stress Feedback

When **Visualize Strain** is enabled on the `RopeController`, the renderer:

1. **Thins** the tube as the rope stretches, down to **Max Thinning Scale**.
2. **Tints** the material color (`_BaseColor` or `_Color`) toward **Stretch Color**.

---

## Seamless Joints Between Linked Ropes (1.3)

When the end of one rope is welded to the end of another rope with a **[Rope Link](/docs/tensio/core-components/rope-link/)** — as `RopeLink.SplitIntoLinkedSegments` and **Add Link** do — the two ropes render as one tube:

* the curve has the same direction on both sides of the joint (no kink);
* the texture and the twist continue across the joint, also while the twist animates;
* the end caps at the joint are left out while the neighbor is drawn as a tube (they stay when the neighbor is drawn as a line or hidden by LOD).

This applies to an end joined by exactly one Weld link to an end of another rope. Y-junctions, ropes hanging from the middle of another rope, Distance links and broken links are drawn as separate ropes. `ContinuesAtStart` and `ContinuesAtEnd` tell you whether an end currently continues into a neighbor.

---

## Baking

**Bake Mesh** (Rope Controller ▸ General) or **Bake to Static Mesh** (Scene view toolbar) saves the current mesh as an asset and a prefab. From code, `BakeMesh()` returns a copy of the current mesh.
