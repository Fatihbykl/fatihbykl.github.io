---
title: "01. Getting Started"
description: "System requirements, installation steps, first scene audit, and optimization workflow in FuzzyOptimizer."
slug: docs/fuzzyoptimizer/getting-started
---

[← Back to Overview](/docs/fuzzyoptimizer/) | [Next: Dashboard & Editor UI →](/docs/fuzzyoptimizer/dashboard/)

---

## Requirements

FuzzyOptimizer leverages modern Unity compilation techniques and multithreaded computing for zero-lag editing and auditing:

| Item | Requirement | Notes |
| :--- | :--- | :--- |
| **Unity Version** | Unity 2022.3 – 6.6 | Tested on 2022.3 LTS, Unity 6.0 and 6.6. Unity 6 features (GPU Resident Drawer, GPU occlusion) are enabled automatically |
| **Render Pipeline** | Universal Render Pipeline (URP 14 – 17) recommended | Built-in Render Pipeline also supported out-of-the-box, including the proxy and impostor shaders |
| **Core Packages** | Burst, Collections, Mathematics, Render Pipelines Core / Universal | Installed automatically through the Unity Package Manager |
| **uGUI Support** | Optional (`com.unity.ugui`) | UI audit rules activate automatically when the package is detected in the project |

:::tip[Burst Acceleration]
The mesh decimator runs Burst-compiled C# jobs across worker threads, enabling real-time LOD generation and massive batch decimation without freezing the Unity Editor main thread.
:::

---

## Installation

1. **Import the Package:** Open the Unity Package Manager (**Window > Package Manager**), navigate to **My Assets**, locate **FuzzyOptimizer**, and click **Import**.
2. **First Run & Welcome Dialog:** Allow Unity to compile assemblies. On first launch, the Welcome window opens with quick links to the Dashboard and the showcase scene. You can reopen it at any time from:
   ```text
   Window > Fuzzy Logic Labs > FuzzyOptimizer > Welcome
   ```
3. **Configure Version Control:** Optionally add `FuzzyOptimizerReports/` to your `.gitignore` file. All automated scan exports will be written there.

### Package Directory Structure

FuzzyOptimizer organizes its assets cleanly under `Assets/FuzzyLogicLabs/FuzzyOptimizer/`:

```text
FuzzyOptimizer/
├── Editor/              # Scene Doctor, audit rules, optimization tools, dashboard UI, reports, and CLI
│   └── OpenWorld/       # Open World module (editor): multi-level HLOD, far layer, batch/CLI builds
├── Runtime/             # Production-ready runtime components (pooling, culling, impostors, benchmark markers)
│   ├── Shaders/         # FuzzyOptimizer/Proxy and FuzzyOptimizer/Impostor (URP + Built-in)
│   └── OpenWorld/       # Open World module (runtime): HLOD Controller, far layer hand-off
├── Demo/                # Fuzzy Harbor showcase scene and its procedural demo assets
├── Tests/               # Editor, Open World and Play Mode test suites
├── CHANGELOG.md
└── OpenWorld_Guide.md   # Offline copy of the Open World guide
```

:::note[Optional Open World Module]
The Open World module lives in its own assemblies (`FuzzyOptimizer.OpenWorld.Runtime`, `FuzzyOptimizer.OpenWorld.Editor`). If you do not need it, you can delete `Editor/OpenWorld` and `Runtime/OpenWorld`; the rest of the package does not depend on them. See [Open World & Large Worlds](/docs/fuzzyoptimizer/open-world/).
:::

---

## Your First Scene Scan

Running an audit on your scene takes less than 5 seconds:

1. Open the scene you want to inspect.
2. Open the dashboard via **`Window > Fuzzy Logic Labs > FuzzyOptimizer > Dashboard`**. The open scenes are scanned immediately. You can re-scan at any point by pressing **F5**.
3. Choose your target platform in the dashboard header's **Target** dropdown:
   - **Mobile**
   - **Standalone VR**
   - **Desktop Mid** (Default)
   - **Desktop High**
   - **Custom** (Assigned via Project Settings)
4. The **Overview** page displays:
   - **Health Score (0–100):** Real-time weighted evaluation of scene quality.
   - **Projected Score:** What your score will become after running all non-destructive *Safe* fixes.
   - **Budget Gauges:** Current draw calls, visible triangles, and texture VRAM against your platform target.
   - **Top Issues:** Immediate high-priority bottlenecks requiring attention.

---

## Your First Optimization

Depending on your workflow and risk tolerance, you can choose between an automated 1-click pipeline or an item-by-item manual review:

### The Fast Path: One-Click Optimize

1. Click **One-Click Optimize** on the Overview page (or use `Window > Fuzzy Logic Labs > FuzzyOptimizer > One-Click Optimize…`).
2. Choose your optimization preset:
   - **Safe:** Import settings and non-visual render tweaks only.
   - **Balanced (Recommended):** Safe fixes + static tagging, LOD generation, material sharing, and occlusion setup.
   - **Aggressive:** Balanced fixes + HLOD, mesh combining, aggressive distance culling, and texture clamps.
3. Review the included pipeline steps in the interactive preview dialog. Uncheck any step you wish to bypass.
4. Click **Apply**. The complete sequence executes inside a single revertible session.
5. The **Results** page displays a side-by-side before/after comparison. Click **Revert** at any time to undo all changes cleanly.

:::caution[Edit Mode Only]
Optimizations, One-Click Optimize and Scene Doctor fixes run in **Edit Mode** only. In Play Mode, scene changes would hit the running copy and be lost when you stop, while asset and project setting changes would stay, so FuzzyOptimizer refuses to run them and shows a warning. *Optimize & Measure FPS* enters and leaves Play Mode on its own.
:::

### The Careful Path: Granular Scene Doctor Review

1. Switch to the **Scene Doctor** tab to inspect issues grouped by audit rule category.
2. Click **Fix All Safe** at the top right to apply all zero-visual-impact fixes in bulk.
3. Review **Moderate** fixes category by category or rule by rule, inspecting the target objects in the Hierarchy before applying changes.

For deeper technical details, explore [One-Click Optimize](/docs/fuzzyoptimizer/one-click-optimize/) and [Scene Doctor](/docs/fuzzyoptimizer/scene-doctor/).

### Large or Streamed Worlds

If your project uses a **floating origin**, streams **tile scenes** (World Streamer 2 and similar), or contains objects rendered by **GPU Instancer** or owned by a networking package, do these two things before optimizing:

1. **Settings › Large worlds:** turn on **World shift mode**, so no generated object is marked *Batching Static* and baked occlusion is not used. Known world movers are also detected automatically.
2. **Settings › Exclusions:** check that third-party objects are excluded (`GPUInstancer`, `GPUI`, `NetworkObject` and `NetworkIdentity` are excluded by default).

Then continue with [Open World & Large Worlds](/docs/fuzzyoptimizer/open-world/).

---

## Try It on the Showcase Scene

To test FuzzyOptimizer without modifying your production project, open the bundled demo scene:

```text
Assets/FuzzyLogicLabs/FuzzyOptimizer/Demo/FuzzyOptimizer_Showcase.unity
```

This scene (**Fuzzy Harbor**) contains deliberately crafted bottlenecks for every rule group (dense meshes, uncompressed 4K textures, unbaked occlusion, missing scripts, and un-instanced props). For an interactive walkthrough, see [Showcase Scene: Fuzzy Harbor](/docs/fuzzyoptimizer/showcase-scene/).

For a large streamed world, generate the **Open World Port** demo (about 18,000 renderers in 9 streamed tile scenes, with a floating origin) from `Window > Fuzzy Logic Labs > FuzzyOptimizer > Demo > Create Open World Port Demo`. See [Open World: Demo](/docs/fuzzyoptimizer/open-world/#7-demo-open-world-port).

:::note[Pro Tip]
Work on a duplicate copy of the showcase scene, or commit your project before optimizing. While every change is tracked in the session journal and can be reverted, a clean copy makes experimenting with different optimization levels seamless.
:::

