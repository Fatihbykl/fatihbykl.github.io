---
title: Quick Start Guide
description: Step-by-step guide to creating, configuring, and pinning your first physics rope in Unity under 60 seconds.
slug: docs/tensio/quick-start
---

This guide will walk you through setting up a basic interactive physics rope in your scene in under a minute.

<video autoplay loop muted playsinline class="w-full rounded-xl border border-neutral-800 shadow-md my-4">
  <source src="/images/tensio/quick_start_1.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

---

## 1. Creating a Rope

### The Fast Way: GameObject Menu

In the Hierarchy, right-click and choose **Tensio** > **Elastic Rope** or **Tensio** > **Chain Rope** (also under **GameObject** > **3D Object** > **Tensio**). The rope is created at the Scene view pivot with its controller, renderer and default material, and is framed in the Scene view. Skip to [Step 4](#step-4-configure-initial-parameters).

### Step 1: Create the Container GameObject

Create an empty GameObject in your scene to act as the rope container:
1. In the Unity Hierarchy, right-click and choose **Create Empty**.
2. Rename the GameObject to `MyRope`.

### Step 2: Add the Physics Controller

With `MyRope` selected in the Hierarchy:
1. In the Inspector, click **Add Component**.
2. Search for and select **`Rope Controller`**.

The `RopeController` component manages the internal XPBD physics simulation, particle arrays, and constraints. It creates its control points for you, starting at the GameObject.

### Step 3: Add a Visual Renderer

The rope needs a renderer component to be visible in the camera view. Choose one of two rendering styles:

* **Option A: Continuous Tube (`Rope Renderer`)**
  * Generates a procedural smooth 3D mesh along the physics particles.
  * Assign a material, or click **Assign Default Rope Material** in the renderer's inspector.
* **Option B: Rigid Chain Links (`Rope Chain Renderer`)**
  * Renders individual chain links via GPU instanced batching.
  * Assign a `Link Mesh` (e.g., chain link FBX) and an instancing-enabled `Material`.

:::tip[Quick Renderer Switching]
You can change the **Type** field on the `Rope Controller` inspector between `Elastic` and `Chain`. Tensio will automatically switch the renderer components for you!
:::

### Step 4: Configure Initial Parameters

In the **General** tab of `Rope Controller`:
* **Particle Count:** `20` is a good start (more particles give smoother curves at a higher cost).
* **Length:** with **Auto-Fit to Curve** on, the length follows the curve. Turn it off and type a length, then click **Scale** to resize the curve to it — or **Fit** to take the curve's length.
* **Pin First Particle** (on by default) holds the start of the rope at the GameObject.

### Step 5: Enter Play Mode

Click the **Play** button in Unity. You will see your rope spawn, drape under realistic gravitational acceleration, and settle smoothly!

:::tip[Shape it in the editor]
Click **Relax Shape** in the General tab to let the rope drape in the editor, so it already hangs naturally when Play starts.
:::

---

## 2. Pinning the Rope to Anchors

Anchoring ropes to static environmental points or moving Rigidbodies requires just a couple of clicks:

<video autoplay loop muted playsinline class="w-full rounded-xl border border-neutral-800 shadow-md my-4">
  <source src="/images/tensio/quick_start_2.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

1. Select your `MyRope` GameObject in the Hierarchy.
2. In the Scene View, click any control point along the curve (for example, the top point).
3. In the floating **Point Editor** window, check the **"Pinned"** toggle.
4. Drag and drop the target GameObject you wish to attach to into the **Target** field, or click the **Eye Dropper** tool and select the object directly in the 3D scene view.
5. Press **Play**. The top anchor point will remain pinned while the rest of the cable swings dynamically like a pendulum!

:::note[Static vs Dynamic Pinning]
* If the **Target** field is left empty, the particle is pinned to its initial world-space position.
* If assigned to an object with a non-kinematic **Rigidbody**, Tensio automatically establishes **two-way coupling** — the rope pulls the body and the body pulls the rope!
* To make the collider objects in your scene collide with ropes cheaply, use **[Make Colliders Rope-Ready](/docs/tensio/toolbars/make-colliders-rope-ready/)**.
:::

---

## Next Steps

- Learn about all simulation parameters in the **[Rope Controller Deep Dive](/docs/tensio/core-components/rope-controller/)**.
- Configure procedural tube meshes in **[Rope Renderer](/docs/tensio/core-components/rope-renderer/)**.
- Set up GPU-instanced chain links in **[Rope Chain Renderer](/docs/tensio/core-components/rope-chain-renderer/)**.
- Join ropes together with **[Rope Links](/docs/tensio/core-components/rope-link/)**.
- Open the showcase scene `Tensio/Demos/Scenes/LinksAndLODScene` (or click **Open Showcase Scene** in the Welcome Window).
