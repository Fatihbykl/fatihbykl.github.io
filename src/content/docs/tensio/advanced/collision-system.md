---
title: Collision System Architecture
description: Comparison and configuration of Tensio's 3 collision tiers — World SphereCast, Analytical SDF Proxies, and Spatial Hash Inter-Rope collisions.
slug: docs/tensio/advanced/collision-system
---

Tensio offers three distinct collision modes tailored for different scene scales and performance budgets:

---

## 1. World Collision (Standard Unity Colliders)

The most flexible method, allowing ropes to interact with the broader game world (static terrain, complex architecture, arbitrary convex/concave mesh colliders, and dynamic objects).

* **Mechanism:** Dispatches parallel `Physics.SphereCast` ray sweeps along particle trajectories.
* **Setup:** On `RopeController` (**Physics** tab), set the **Collision Mask** to your target layers (e.g. `Default`, `Ground`, `Obstacles`). It is `Nothing` by default, so new ropes ignore world colliders until you set it.
* **Response:** **Friction** (`0.2` default) and **Particle Radius** (`0.05` default) control how the rope rests and slides.

:::tip[Pros & Cons]
* **Pros:** Works out of the box with all standard Unity colliders without scene modification.
* **Cons:** Higher CPU overhead with high particle counts; sharp triangular mesh edges can cause slight jitter if substeps are low.
:::

---

## 2. Proxy Collision (Analytical Geometric Primitives)

An ultra-fast, zero-allocation collision system running entirely within Burst jobs that bypasses Unity's PhysX engine completely.

* **Mechanism:** Solves analytical **Signed Distance Fields (SDF)** inside Burst C# jobs for mathematical spheres, boxes, capsules, and infinite planes.
* **Setup:** Attach a proxy component to your target GameObject:
  * `RopeSphereProxy`
  * `RopeBoxProxy`
  * `RopeCapsuleProxy`
  * `RopePlaneProxy`
  *(Or use the automated [Make Colliders Rope-Ready](/docs/tensio/toolbars/make-colliders-rope-ready/) tool).*

Proxies work regardless of the Collision Mask.

### Two-Way Coupling

Enable **Enable Two-Way Coupling** on the `RopeController` to push back the Rigidbodies of the proxies the rope hits (a rope swept across a stack of crates knocks them over). **Two-Way Coupling Force** scales the reaction.

:::tip[Pros & Cons]
* **Pros:** Up to 10x faster than PhysX raycasts; perfectly smooth surface gliding; mathematically immune to tunneling.
* **Cons:** Restricted to analytical primitive shapes.
:::

---

## 3. Inter-Rope Collision (Rope-on-Rope)

Prevents ropes from passing through other ropes, essential for tangled cable piles, nets, or whip-cracking mechanics. Collision of a rope with **itself** is controlled separately by **Enable Self Collision** (on by default; turn it off for long ropes that cannot cross themselves).

* **Mechanism:** Global uniform **Spatial Hashing** executed across all registered particles.
* **Setup:**
  1. On each `RopeController`, check **Enable Interaction** (Physics ▸ Inter-Rope Collision). The first time, a `RopeInteractionManager` is added to the scene for you (you can also add one yourself).
  2. Tune the manager and **Inter Rope Stiffness** on the ropes.

The manager steps the ropes it drives together, with its own **Sub Steps** (default `10`). It is also what solves [Rope Links](/docs/tensio/core-components/rope-link/) and [custom constraints](/docs/tensio/advanced/custom-constraints/).

### Configuration Parameters
* **Cell Size** (manager): size of spatial hash buckets. Set slightly larger than your thickest rope's diameter (default `0.2` m).
* **Inter Rope Stiffness** (rope): softness of rope-on-rope contacts, `0.1` – `1` (default `0.5`, recommended for numerical stability).
