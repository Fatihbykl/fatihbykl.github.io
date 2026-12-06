---
title: Custom Constraints (IRopeConstraint)
description: Write your own constraints between ropes, or between a rope and anything else, solved in lockstep with the rope solvers.
slug: docs/tensio/advanced/custom-constraints
---

[Rope Links](/docs/tensio/core-components/rope-link/) are built on a public API you can use too: `IRopeConstraint`. A constraint registered with the `RopeInteractionManager` is solved after every sub-step of every rope, on the main thread, with full read/write access to the particles.

Use it for joints Rope Links do not cover: a particle sliding along a rail, a pulley that transfers length between two ropes, a soft attachment to a custom physics object, a magnet…

---

## The Interface

```csharp
namespace Tensio
{
    public interface IRopeConstraint
    {
        // Once per fixed step, before the first sub-step: reset per-step accumulators.
        void BeginStep();

        // After every sub-step, RopeInteractionManager.ConstraintIterations times in a row.
        // iteration == 0 is the first call of a sub-step.
        void Solve(float subStepDt, int iteration);

        // Once per fixed step after the last sub-step, before the ropes finalize the frame.
        void EndStep(float dt);
    }
}
```

When `Solve` runs, all rope jobs of that sub-step have completed and velocities have already been derived from positions. A constraint that moves a particle by `dx` must therefore also add `dx / subStepDt` to its velocity — exactly what an XPBD solver does. `RopeConstraintUtility.Displace()` does both, and uses the rope's own sub-step length when LOD lets it run fewer sub-steps than the manager.

---

## Example: Keep a Particle above a Plane

```csharp
using Tensio;
using Unity.Mathematics;
using UnityEngine;

public class FloorConstraint : MonoBehaviour, IRopeConstraint
{
    public RopeController Rope;
    public float Height = 0f;

    void OnEnable()  => RopeInteractionManager.GetOrCreate().RegisterConstraint(this);
    void OnDisable() { if (RopeInteractionManager.Instance) RopeInteractionManager.Instance.UnregisterConstraint(this); }

    public void BeginStep() { }

    public void Solve(float subStepDt, int iteration)
    {
        if (Rope == null || !Rope.IsSimulated) return;
        var solver = Rope.Solver;
        var positions = solver.Positions;
        var inverseMasses = solver.InverseMasses;
        for (int i = 0; i < positions.Length; i++)
        {
            if (inverseMasses[i] == 0f) continue;           // pinned particle
            float depth = Height - positions[i].y;
            if (depth > 0f)
                RopeConstraintUtility.Displace(solver, i, new float3(0f, depth, 0f), subStepDt);
        }
    }

    public void EndStep(float dt) { }
}
```

---

## Notes

* **Registering a constraint switches the manager to lockstep mode**: it steps every rope one sub-step at a time so constraints can run in between. Ropes then use the manager's **Sub Steps**.
* `RegisterConstraintFirst()` puts a constraint before the others (they are solved in registration order, which keeps results deterministic).
* `RopeConstraintUtility.Resolve(rope, index)` turns `-1` into the last particle (and `-2` into the one before it); it returns `-1` when the rope has no particle data or the index is out of range.
* Check `rope.IsSimulated` (running) and `rope.IsAvailable` (has data, possibly frozen or static). A frozen or static rope should be treated as a fixed anchor: do not move its particles.
* In `BeginStep`, `solver.ExcludeFromInterRope` lets you exclude particles from rope-on-rope collision (Rope Links use it for welded particles).
* Increase `RopeInteractionManager.ConstraintIterations` (2–4) for structures with many interconnected constraints.
