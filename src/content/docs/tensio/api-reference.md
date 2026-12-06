---
title: Tensio — C# Scripting API Reference
description: Public API of RopeController, renderers, Rope Links, the interaction manager, LOD and custom constraints, with examples.
slug: docs/tensio/api-reference
---

All Tensio types live in the `Tensio` namespace (demo scripts in `Tensio.Demos`).

```csharp
using Tensio;
```

---

## 1. `RopeController`

The simulation component of a rope.

### Settings

| Member | Type | Description |
| :--- | :--- | :--- |
| `InitSettings` | `RopeInitSettings` | Type, ParticleCount, Length, AutoCalculateLength, PinFirstParticle, FollowFirstParticle, IsClosedLoop. Changes apply on `InitializeRope()`. |
| `PhysicsSettings` (alias `Settings`) | `RopePhysicsSettings` | Gravity, SubSteps, Compliance, SolverIterations, StretchLimit, damping, collision, breaking, debris… Most fields apply live. |
| `AeroSettings` | `AerodynamicsSettings` | WindDirection, WindSpeed, TurbulenceStrength, TurbulenceFrequency, AirDrag. |
| `ControlPoints` | `List<BezierPoint>` | Bezier shape (Position, TangentIn/Out, Mode, IsPinned, PinTarget, PinOffset). Call `RefreshParticlesFromBezier()` after editing. |
| `InitMode` | `RopeInitMode` | `Bezier` or `Spline` (with the Splines package; see `SplineReference`, `PinnedSplineKnots`). |
| `BehaviorVersion` | `int` | `0` = 1.2 physics, `1` = 1.3. See [Upgrading](/docs/tensio/upgrading/). |
| `UsesLegacyBehavior` | `bool` | True for 1.2 physics. |
| `DefaultBehaviorVersionForNewRopes` | `static int` | Version given to ropes created with `AddComponent`. |

### State

| Member | Type | Description |
| :--- | :--- | :--- |
| `ParticleCount` | `int` | Number of particles. |
| `CurrentLength` | `float` | Rest length (m). |
| `CurrentStressRatio` | `float` | Stretch of the rope (`> 1` = under tension). |
| `AverageVelocity` | `float` | Average particle speed (m/s). |
| `Positions` / `Velocities` | `NativeArray<float3>` | Particle buffers of the solver (complete jobs with `Solver.CompleteJobs()` before reading outside the rope's own callbacks). |
| `Solver` | `RopeSolver` | The underlying solver (positions, velocities, inverse masses). |
| `PinConstraints` | `List<PinConstraint>` | Active pins. |
| `IsSimulated` | `bool` | Stepped this frame (initialized, enabled, not static or frozen). |
| `IsAvailable` | `bool` | Has particle data others can attach to (also when frozen or static). |
| `IsFrozen` | `bool` | Frozen by `Freeze()` (e.g. by LOD). |
| `HasDynamicBodyPins` | `bool` | Pinned to at least one non-kinematic Rigidbody. |
| `AttachedLinks` / `AttachedLinkCount` | `IReadOnlyList<RopeLink>` / `int` | Enabled Rope Links attached to this rope. |
| `AllRopes` | `static List<RopeController>` | Every active rope. |

### Methods

| Method | Description |
| :--- | :--- |
| `InitializeRope()` | Rebuilds the solver from `InitSettings` (call after changing ParticleCount, Type or Loop at runtime). |
| `PinParticle(int index, Transform target, Vector3 worldPos)` | Pins a particle to `target` at `worldPos` (the local offset is computed). |
| `UnpinParticle(int index)` / `UnpinAll()` | Removes pins. |
| `SetCurrentLength(float length)` / `ChangeLength(float delta)` | Changes the rest length (winches, grappling hooks). |
| `GetParticlePosition(int i)` / `GetParticleVelocity(int i)` | Reads one particle. |
| `SetParticlePosition(int i, Vector3 pos)` | Teleports a particle (velocity reset). |
| `SetVelocities(int i, Vector3 vel)` | Sets a particle's velocity. |
| `AddForce(int i, Vector3 force)` / `AddForceToAll(Vector3 force)` | Applies forces. |
| `AddExplosionForce(float force, Vector3 position, float radius)` | Pushes particles away from a point. |
| `GetVisualPositions(NativeArray<float3> output)` | Interpolated, pin-snapped positions as rendered. |
| `Raycast(Ray ray, out float distance, out int segment, out float fraction)` | Ray test against the rope. |
| `Split(int segment, float fraction)` | Cuts the rope; the far part becomes a new rope. |
| `SplitAtWorldPosition(Vector3 worldPos)` | Cuts at the point closest to a world position. |
| `SplitAtParticle(int index)` | Cuts exactly at a particle without adding one; returns the new rope (used by `SplitIntoLinkedSegments`). |
| `ApplyLongRopePreset()` | Solver Iterations 2, Stretch Limit 0.05. |
| `Freeze()` / `Wake()` | Stops / resumes the simulation; a frozen rope keeps its shape and anchors linked ropes. |
| `RefreshParticlesFromBezier()` / `RefreshParticlesFromSpline()` | Re-samples particles and pins from the curve. |
| `GetCalculatedCurveLength()` / `ScaleCurveToLength(float length)` | Curve length, and scaling the curve to a length. |

### Events

```csharp
// A particle hit something: contact point and impact speed (m/s).
public event Action<Vector3, float> OnCollisionImpulse;

// The rope was cut or snapped.
public event Action OnRopeCut;

// The rope was cut by Split: (this rope, the new rope or null, segment index of the cut).
// Particle i > segmentIndex of the old rope becomes particle i - segmentIndex of the new one.
public event Action<RopeController, RopeController, int> OnSplit;
```

---

## 2. `RopeRenderer`

| Member | Type | Description |
| :--- | :--- | :--- |
| `Material` | `Material` | Rope material. |
| `Radius`, `TextureTiling`, `UVOffset` | `float` | Tube radius, texture repeats per meter, texture offset. |
| `TurnsPerMeter`, `TwistOffset`, `TwistSpeed` | `float` | Twist settings. |
| `StretchReactiveTwist`, `MinTwistScale` | `bool`, `float` | Stretch-reactive twist. |
| `ContinuesAtStart` / `ContinuesAtEnd` | `bool` | The end continues seamlessly into a linked rope (no cap). |
| `HasData`, `VertexCount`, `IndexCount` | | Mesh buffer state. |
| `GetVertices()` | `NativeArray<RopeVertex>` | Vertex buffer (position, normal, tangent, uv). |
| `GetIndices()` | `NativeArray<int>` | Index buffer (32-bit since 1.3). |
| `BakeMesh()` | `Mesh` | Copy of the current mesh. |

## 3. `RopeChainRenderer`

`LinkMesh`, `LinkMaterial`, `LinkSpacing`, `LinkOffset` (scroll links along the rope) and `BakeMesh()`.

---

## 4. `RopeLink`

See **[Rope Links](/docs/tensio/core-components/rope-link/)**.

| Member | Description |
| :--- | :--- |
| `RopeA`, `ParticleA`, `RopeB`, `ParticleB` | Linked particles (negative = from the end). |
| `Mode` (`Weld` / `Distance`), `RestLength`, `Compliance`, `BendingContinuity`, `BreakForce` | Joint settings. |
| `IsBroken`, `OnBreak` | Breaking. Enable the component again to rejoin. |
| `CurrentForce`, `SmoothedForce`, `CurrentGap`, `HasForce`, `WasSolvedLastStep` | Live values. |
| `static Connect(ropeA, particleA, ropeB, particleB)` | Weld (snapping B onto A). |
| `static Connect(ropeA, particleA, ropeB, particleB, LinkMode mode, bool snap)` | Link with a mode. |
| `static SplitIntoLinkedSegments(rope, segments)` | Cuts a running rope into welded segments; returns them in order. |
| `SnapBToA()` | Moves B's particle onto A's. |

---

## 5. `RopeInteractionManager`

Steps ropes together for rope-on-rope collision and solves constraints (Rope Links).

```csharp
public class RopeInteractionManager : MonoBehaviour
{
    public static RopeInteractionManager Instance { get; }
    public static RopeInteractionManager GetOrCreate();

    public int   SubSteps = 10;             // replaces the Sub Steps of the 1.3 ropes it drives
    public float CellSize = 0.2f;           // spatial hash cell, larger than the thickest rope
    public int   ConstraintIterations = 1;  // 2-4 for dense nets
    public bool  StepLegacyRopes = true;    // also step 1.2 ropes (false on auto-created managers)

    public void Register(RopeController rope);
    public void Unregister(RopeController rope);
    public bool Drives(RopeController rope);

    public void RegisterConstraint(IRopeConstraint c);
    public void RegisterConstraintFirst(IRopeConstraint c);
    public void UnregisterConstraint(IRopeConstraint c);
}
```

---

## 6. `RopeLODController`

See **[LOD System](/docs/tensio/advanced/lod-system/)**.

```csharp
public class RopeLODController : MonoBehaviour
{
    public LODProfile Profile;              // Custom, VisualOnly, Balanced, LongRope
    public void ApplyProfile(LODProfile p);

    public float DistanceMeshToLine, DistanceLineToCull, DistanceSuspendPhysics;
    public LevelDrawMode LOD0_Draw, LOD1_Draw, LOD2_Draw;          // Mesh, Line, Hidden
    public LevelPhysics  LOD0_Physics, LOD1_Physics, LOD2_Physics, FarPhysics; // Simulate, FreezeWhenSettled, Freeze

    public int   CurrentLOD { get; }        // 0 mesh, 1 line, 2 not drawn, 3 suspended/frozen
    public float CurrentDistance { get; }
    public bool  IsPhysicsFrozen { get; }
    public bool  IsSettled { get; }
    public int   CurrentSubSteps { get; }
}
```

---

## 7. `IRopeConstraint`

Your own constraints, solved after every sub-step. See **[Custom Constraints](/docs/tensio/advanced/custom-constraints/)**.

---

## 8. Example: Cable Safety Monitor

```csharp
using UnityEngine;
using Tensio;

public class CableSafetyMonitor : MonoBehaviour
{
    [SerializeField] private RopeController cable;
    [SerializeField] private RopeLink hook;          // the joint holding the load
    [SerializeField] private float warnStress = 1.25f;

    void OnEnable()
    {
        cable.OnRopeCut += HandleCut;
        if (hook != null) hook.OnBreak += HandleHookBroke;
    }

    void OnDisable()
    {
        cable.OnRopeCut -= HandleCut;
        if (hook != null) hook.OnBreak -= HandleHookBroke;
    }

    void Update()
    {
        if (cable.CurrentStressRatio > warnStress)
            Debug.LogWarning($"Cable stretched {cable.CurrentStressRatio:F2}x");

        if (hook != null && !hook.IsBroken)
            Debug.Log($"Hook load: {hook.SmoothedForce:0} N of {hook.BreakForce:0} N");
    }

    void HandleCut() => Debug.LogError("Cable cut!");
    void HandleHookBroke(RopeLink link) => Debug.LogError($"{link.name} gave way");
}
```
