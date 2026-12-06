---
title: Splines Integration
description: Use a Unity Spline Container as the initial shape of a rope, and pin it at spline knots.
slug: docs/tensio/advanced/splines
---

Tensio can take a rope's initial shape from a **Unity Spline** instead of its own Bezier control points. This is handy when your level already uses splines (roads, rails, cable paths) or when you prefer Unity's spline tools.

---

## Requirements

Install the **Splines** package (`com.unity.splines`) from the Package Manager. Tensio detects it automatically (the `TENSIO_SPLINES_SUPPORT` define is set by its assembly definition); without the package, spline mode is simply not offered. The welcome window shows whether the integration is active.

---

## Setup

1. Create a spline: **GameObject** > **Spline** > **Draw Splines Tool** (or any Spline Container).
2. Select your rope and, in **Rope Controller ▸ General**, set **Init Mode** to `Spline`.
3. Assign the **Spline Reference** (the `SplineContainer`).
4. List the knots to pin in **Pinned Spline Knots** (e.g. `0` and the last knot index to hold both ends).

The rope samples its particles evenly along the spline. Each pinned knot pins the particle closest to it, attached to the Spline Container's Transform — move the container and the pinned points follow.

* **Length**: with **Auto-Fit to Curve**, the rope length equals the spline length. **Scale** scales the spline to a given length.
* Editing the spline updates the rope immediately in the editor.
* When knot `0` is pinned, **Pin First Particle** is turned on for you.

---

## Scripting

```csharp
rope.InitMode = RopeController.RopeInitMode.Spline;
rope.SplineReference = mySplineContainer;
rope.PinnedSplineKnots = new List<int> { 0, mySplineContainer.Spline.Count - 1 };
rope.RefreshParticlesFromSpline();   // re-sample particles and pins
```

These members exist only when the Splines package is installed; wrap such code in `#if TENSIO_SPLINES_SUPPORT` if your project may not have it.
