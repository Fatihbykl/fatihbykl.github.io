---
title: Rope Links
description: Join ropes particle to particle — weld segments into one cable, build Y-ropes, nets and breakable joints that carry tension both ways.
slug: docs/tensio/core-components/rope-link
---

A `RopeLink` (new in 1.3) physically joins a particle of one rope to a particle of another rope — or of the same rope. Tension and motion pass through the joint in both directions, so linked ropes behave like one structure.

Use links for:

* **Long cables built from segments** — welded end to end, they behave and render as one rope.
* **Y-ropes and junctions** — several ropes welded to one point.
* **Hanging loads from the middle of a rope** — a rope linked to any particle of a cable.
* **Nets, bridges, ladders** — many ropes linked at their crossings.
* **Breakable joints** — a link that snaps above a force, and can be rejoined.

---

## Creating a Link in the Editor

1. Select a rope and open the **Extras** tab of its `RopeController`.
2. Click **Add Link**. A `RopeLink` is added to the same GameObject, starting from this rope's **end**.
3. Set **Connect To** to the other rope (drag it from the Hierarchy).
4. Choose the points: **From This Rope's** (start, end, or a particle number) and **To Its** (on the other rope).

Every link of the rope is listed in Extras with an on/off toggle, a remove button and its settings, so you rarely need to look at the `RopeLink` component itself. A rope that is the *other* side of a link also lists it, with a **Select** button.

When the two points are apart in the editor, the link shows the gap with a button that closes it — otherwise the joint snaps shut when Play starts, which can jerk the ropes. In Play Mode it shows the current gap and force, and **Rejoin** for a broken link.

:::tip[One cable from several ropes]
Draw the pieces end to end and give each piece an **Add Link** to the next one (end → start, Weld). The defaults are exactly what you need: the joint carries tension, resists bending like the rope itself (**Bending Continuity**), and the ropes [render as one seamless tube](/docs/tensio/core-components/rope-renderer/#seamless-joints-between-linked-ropes-13). Each piece keeps its own material, LOD and pins.
:::

---

## Parameters

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **Rope A** / **Particle A** | `RopeController` / `int` | — / `-1` | First rope and its particle. Negative indices count from the end: `-1` is the last particle. |
| **Rope B** / **Particle B** | `RopeController` / `int` | — / `0` | Second rope (may be Rope A itself, e.g. to close a loop) and its particle. |
| **Mode** | `LinkMode` | `Weld` | `Weld`: the two particles become one point. `Distance`: they stay **Rest Length** apart, like a rod. |
| **Rest Length** | `float` | `0` | Distance mode: distance kept between the particles. |
| **Compliance** | `float` | `0` | Softness of the joint, in the units of the rope Compliance. `0` = rigid. |
| **Bending Continuity** | `bool` | `true` | Weld mode: keeps an end-to-end joint from kinking, using the lower Bending Stiffness of the two ropes. |
| **Break Force** | `float` | `0` | Force (N) at which the link breaks. `0` = unbreakable. |

---

## How Links Are Solved

Links are solved by the **`RopeInteractionManager`** after every sub-step, so linked ropes step together. If the scene has no manager, the first link creates one. That automatic manager:

* steps every 1.3 rope with the manager's **Sub Steps** (default `10`), which replace the ropes' own Sub Steps; ropes with 1.2 behavior keep stepping themselves, exactly as before;
* solves each constraint **Constraint Iterations** times per sub-step (default `1`; use `2`–`4` for heavily interconnected nets).

A rope that is **frozen** (by LOD) or **static** acts as a fixed anchor for the ropes linked to it.

When the linked ropes have a **Stretch Limit**, the limit also applies across links: a pull on the far end of a chain of segments reaches the anchor at once. See [Long Ropes](/docs/tensio/advanced/long-ropes/).

---

## Breaking and Rejoining

With a **Break Force** above zero, the link breaks when the force it carries exceeds it. A broken link:

* raises `OnBreak`, sets `IsBroken` and disables itself;
* can be **rejoined** by enabling it again (`link.enabled = true`, or **Rejoin** in the inspector).

:::caution[Rejoining over a large gap]
A rejoined weld closes the gap in one step. If the two points are meters apart, the resulting force can exceed **Break Force** at once and the link breaks again. Move the ropes back together first (or call `SnapBToA()`).
:::

Live values: `CurrentForce` (N, last fixed step), `SmoothedForce` (averaged over about 0.5 s; this is what LOD uses to wake frozen ropes), `CurrentGap` (m).

---

## Links and Cutting

Links follow cuts. When a rope is cut, each link moves to the piece that holds its particle, and a link hosted on a rope's GameObject moves with it if needed. A cut piece that is held by a link is never removed as debris.

---

## Scripting

```csharp
using Tensio;

// Weld the end of ropeA to the start of ropeB (snaps B onto A first).
RopeLink link = RopeLink.Connect(ropeA, -1, ropeB, 0);

// Distance link that breaks above 2 kN.
var rod = RopeLink.Connect(ropeA, 10, ropeB, 5, RopeLink.LinkMode.Distance, snap: false);
rod.RestLength = 0.5f;
rod.BreakForce = 2000f;
rod.OnBreak += l => Debug.Log($"{l.name} broke");

// Cut a running rope into 12 welded segments (see Long Ropes).
List<RopeController> parts = RopeLink.SplitIntoLinkedSegments(longRope, 12);
```

`Connect` creates the link on a new GameObject next to rope A (same parent). Links are regular components: you can also `AddComponent<RopeLink>()`, set the fields, and enable it.

For constraints other than particle-to-particle joints, see **[Custom Constraints](/docs/tensio/advanced/custom-constraints/)**.
