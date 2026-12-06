---
title: Rope Controller
description: Complete reference of the RopeController inspector — shape, physics, collision, aerodynamics, breaking, pins, behavior version and quick actions.
slug: docs/tensio/core-components/rope-controller
---

The `RopeController` is the core component of Tensio. It owns the XPBD solver of one rope: its particles, constraints, pins and collisions. Every simulated rope has exactly one `RopeController`, plus a renderer (`RopeRenderer` or `RopeChainRenderer`) on the same GameObject.

---

## Inspector Layout

The inspector is split into five tabs:

| Tab | Contents |
| :--- | :--- |
| **General** | Init mode (Bezier / Spline), rope type, particle count, length, loop, quick actions. |
| **Physics** | Simulation quality, material & collision, aerodynamics, breaking & cutting. |
| **Visuals** | Active renderer and stretch visualization. |
| **Pins** | Read-only list of the pins created from the control points. |
| **Extras** | Optional features (Audio, Winch, LOD) and **Rope Links**. |

:::note[Ropes created before 1.3]
A rope saved with Tensio 1.2 shows a **Tensio 1.2 physics** box at the top of the inspector with an **Upgrade to 1.3 Behavior** button. See **[Upgrading to 1.3](/docs/tensio/upgrading/)**.
:::

---

## 1. General

### Init Settings

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **Init Mode** | `RopeInitMode` | `Bezier` | Where the initial shape comes from: Bezier control points, or a Unity **Spline Container** (see [Splines Integration](/docs/tensio/advanced/splines/)). |
| **Type** | `RopeType` | `Elastic` | `Elastic` (tube) or `Chain` (rigid links). Changing it swaps the renderer component for you. |
| **Particle Count** | `int` | `20` | Simulation resolution (`2` – `200`). More particles give smoother curves at a higher cost. |
| **Length** | `float` | `5` | Rest length in meters. **Fit** sets it to the curve length, **Scale** scales the curve to match it. |
| **Auto-Fit to Curve** | `bool` | `true` | Keeps the length equal to the curve length while you edit the shape. |
| **Loop** | `bool` | `false` | Connects the last particle back to the first (rings, rubber bands). |
| **Pin First Particle** | `bool` | `true` | Pins the first particle to this GameObject when the rope starts. |
| **Follow First Particle** | `bool` | `false` | Moves the GameObject with the first particle every frame (useful when the whole rope travels). |

### Quick Actions

* **Relax Shape** — runs the simulation in the editor so the rope drapes naturally, then keeps that shape.
* **Reset Shape** — straightens the rope at the GameObject position.
* **Bake Mesh** — saves the current rope mesh as a static mesh asset (and a prefab). Run the rope at least once first.
* **Focus Pins** — frames the rope and its pin targets in the Scene view.
* **Snap to GameObject** — moves the rope back to the GameObject. When the rope and its GameObject drift apart, the inspector also offers **Snap Rope to GameObject** and **Move GameObject to Rope**.

---

## 2. Physics

### Simulation Quality

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **Gravity** | `Vector3` | `(0, -9.81, 0)` | Gravity applied to every particle. |
| **Sub Steps** | `int` | `8` | Solver sub-steps per fixed step (`1` – `30`). More sub-steps make the rope stiffer and more stable. |
| **Compliance** | `float` | `0` | Inverse stiffness. `0` = inextensible cable; higher values make it stretchy. |
| **Solver Iterations** | `int` | `1` | Distance passes per sub-step (`1` – `8`). Long ropes stretch roughly in proportion to `1 / passes`; a pass costs much less than a sub-step. |
| **Stretch Limit** | `float` | `0` | Long-range attachments: limits how far a particle can get from the nearest fixed pin (`0.05` = 5 % stretch). `0` = off. See [Long Ropes](/docs/tensio/advanced/long-ropes/). |
| **Linear Damping** | `float` | `0.01` | Velocity damping (`0` – `1`). |
| **Stretch Damping** | `float` | `0` | Damps bouncing *along* the rope (bungee effect) without slowing swinging or falling. |
| **Bending Stiffness** | `float` | `0.1` | Resistance to bending (`0` = fully flexible, `1` = stiff). |
| **Interpolate** | `bool` | `true` | Interpolates rendering between physics steps for smooth motion at high frame rates. |
| **Particle Mass** | `float` | `1` | Mass of each particle (kg). Matters when the rope pulls on Rigidbodies. |
| **Mass Scale** | `float` | `1` | Makes upper particles heavier than lower ones (e.g. `1.1`) so hanging chains converge faster. `1` = off. |
| **Max Velocity** | `float` | `100` | Velocity cap that prevents explosions during violent motion. |
| **Teleport Threshold** | `float` | `0.5` | A pinned particle that moves farther than this in one frame teleports (its velocity is reset). |
| **Warmup Steps** | `int` | `0` | Stabilization steps run on start (high damping, no gravity). |
| **Is Static** | `bool` | `false` | Skips the simulation; the rope follows its curve exactly. |

The **Long Rope Preset** button sets Solver Iterations to `2` and Stretch Limit to `0.05`. **Default** restores `1` and `0`.

### Material & Collision

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **Friction** | `float` | `0.2` | Friction against colliders (`0` – `1`). |
| **Particle Radius** | `float` | `0.05` | Collision radius of each particle. |
| **Collision Mask** | `LayerMask` | `Nothing` | Layers the rope collides with through Unity colliders (SphereCast). Proxy colliders work regardless of this mask. |
| **Enable Interaction** | `bool` | `false` | Rope-on-rope collision through the `RopeInteractionManager` (created automatically when you enable it). |
| **Enable Self Collision** | `bool` | `true` | The rope collides with itself. Turn off on long ropes that cannot cross themselves. |
| **Inter Rope Stiffness** | `float` | `0.5` | Softness of rope-on-rope contacts (`0.1` – `1`). Lower is softer and more stable. |
| **Enable Two-Way Coupling** | `bool` | `false` | Proxy colliders hit by the rope receive a reaction force (their Rigidbodies get pushed). |
| **Two-Way Coupling Force** | `float` | `1` | Multiplier for that reaction force. |

### Aerodynamics

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **Wind Direction** | `Vector3` | `(1, 0, 0)` | Direction of the wind. |
| **Wind Speed** | `float` | `0` | Strength of the steady wind. |
| **Turbulence Strength** | `float` | `0` | Amplitude of the noise added to the wind. |
| **Turbulence Frequency** | `float` | `0.5` | Frequency of that noise (code only). |
| **Air Drag** | `float` | `0.1` | Air resistance (`0` – `1`). |

### Breaking & Cutting

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **Break On Stretch** | `bool` | `false` | The rope snaps when a segment stretches past the ratio below. |
| **Max Stretch Ratio** | `float` | `1.2` | Segment stretch at which it snaps (`1.2` = 20 %). |
| **Break Warmup** | `float` | `1` | Seconds after spawning before breaking is allowed. |
| **Break Index Override** | `int` | `-1` | `-1` breaks at the most stretched segment; `≥ 0` always breaks at this index. |
| **Min Cut Length** | `float` | `0.05` | Cuts that would leave a shorter piece are ignored. |
| **Unpinned Debris Mode** | `DebrisMode` | `None` | What happens to cut pieces with no pins: `None`, `ShrinkAndDestroy` or `ConvertToRigidbody`. Pieces held by a Rope Link are never treated as debris. |
| **Debris Lifetime** | `float` | `3` | Seconds before debris is removed. |
| **Debris Fade Time** | `float` | `1` | Seconds debris spends shrinking before it is removed. |

---

## 3. Visuals

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **Visualize Strain** | `bool` | `true` | Thins the rope and tints it as it stretches. |
| **Stretch Color** | `Color` | `Red` | Tint at maximum stress. |
| **Max Thinning Scale** | `float` | `0.5` | Radius multiplier at maximum stress. |

---

## 4. Pins

Pins are created from the control points: select a point in the Scene view and tick **Pinned** in the Point Editor (see [Bezier Point Window](/docs/tensio/toolbars/bezier-point-window/)). The **Pins** tab lists the resulting constraints:

* **#** — particle index (`0` = start, `Particle Count - 1` = end).
* **To** — target `Transform`. Empty means a fixed point in world space.
* **Kin** — *Kinematic Coupling*: the rope takes full control of the target's Rigidbody instead of exchanging forces with it.
* **Offset** — local offset from the target.

A pin whose target has a non-kinematic **Rigidbody** couples both ways: the rope pulls the body and the body pulls the rope. A body held by several pins (of one or several ropes) is handled as one body.

---

## 5. Extras

* **Procedural Audio**, **Winch System**, **Level of Detail** — add or remove `RopeAudio`, `RopeWinch` and `RopeLODController` with one click.
* **Rope Links** — join this rope to another rope. Add, edit and remove links here; see **[Rope Links](/docs/tensio/core-components/rope-link/)**.
* **Linked Segments / Split** — in Play Mode, cuts the rope into welded segments (see [Long Ropes](/docs/tensio/advanced/long-ropes/)).

---

## Behavior Version

Every rope stores the Tensio physics version it runs with (`BehaviorVersion`): `0` = 1.2, `1` = 1.3. Ropes saved before 1.3 keep `0`, so existing scenes behave exactly as before; new ropes get `1`. See **[Upgrading to 1.3](/docs/tensio/upgrading/)**.
