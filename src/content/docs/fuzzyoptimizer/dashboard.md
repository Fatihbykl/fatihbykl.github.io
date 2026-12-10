---
title: "02. Dashboard & Editor UI"
description: "Master Dashboard controls, navigation pages, metrics calculation, Scene View Heatmap, and Hierarchy issue badges."
slug: docs/fuzzyoptimizer/dashboard
---

[← Previous: Getting Started](/docs/fuzzyoptimizer/getting-started/) | [Next: Scene Doctor →](/docs/fuzzyoptimizer/scene-doctor/)

---

## Editor Menus & Entry Points

FuzzyOptimizer integrates seamlessly into the Unity Editor toolbar, project context menus, and component menus:

| Menu Path | Command / Item | Description |
| :--- | :--- | :--- |
| `Window > Fuzzy Logic Labs > FuzzyOptimizer` | **Dashboard** | Opens the central multi-page optimization dashboard. |
| `Window > Fuzzy Logic Labs > FuzzyOptimizer` | **One-Click Optimize…** | Opens the automated multi-step optimization pipeline dialog. |
| `Window > Fuzzy Logic Labs > FuzzyOptimizer` | **Welcome** | Re-opens the introductory welcome window and quick links. |
| `Window > Fuzzy Logic Labs > FuzzyOptimizer` | **Scene View Heatmap** | Toggles the diagnostic Scene View visualizer overlay. |
| `Window > Fuzzy Logic Labs > FuzzyOptimizer` | **Hierarchy Issue Icons** | Toggles real-time issue indicator icons directly in the Hierarchy window. |
| `Window > Fuzzy Logic Labs > FuzzyOptimizer > Demo` | **Create Open World Port Demo** | Generates the streamed Open World Port demo (see [Open World](/docs/fuzzyoptimizer/open-world/#7-demo-open-world-port)). |
| `Assets > Fuzzy Logic Labs > FuzzyOptimizer` | **Clean Up Unused Generated Assets** | Scans `Assets/FuzzyOptimizer_Generated/` and cleans up orphaned assets. |
| `Assets > Fuzzy Logic Labs > FuzzyOptimizer` | **Convert Demo to Built-in Render Pipeline** | Switches the showcase demo materials to Built-in shaders when the project uses the Built-in Render Pipeline. |
| `Assets > Create > FuzzyOptimizer` | **Optimization Profile** | Creates a new customizable `OptimizerProfile` ScriptableObject asset. |
| `Add Component > FuzzyOptimizer` | *Runtime Components* | Adds components like `ZeroAllocPoolManager`, `GlobalVFXBudgetLimiter`, `Exclude From Optimization`, `Floating Origin Watcher`, etc. (See [Runtime Components](/docs/fuzzyoptimizer/runtime-components/)). |
| `Add Component > FuzzyOptimizer > Open World` | *Open World Components* | `HLOD Controller`, `HLOD Volume`, `HLOD Region`, `HLOD Node`, `HLOD Far Node` (See [Open World](/docs/fuzzyoptimizer/open-world/)). |

:::note[Theme Support]
The entire FuzzyOptimizer UI Toolkit interface automatically adapts to both Unity Editor Dark and Light themes with high-contrast typography and native ergonomics.
:::

---

## Dashboard Header

The persistent top header bar contains primary session controls:

- **Target Platform Dropdown:** Selects the active target profile (*Mobile*, *Standalone VR*, *Desktop Mid*, *Desktop High*, or *Custom*). All performance budgets, audit thresholds, and One-Click recommendations recalculate dynamically.
- **Scan Button (`F5`):** Triggers an immediate re-audit of all currently loaded scenes, updating the health score, issue counts, and budget graphs.

---

## Dashboard Pages

The dashboard sidebar groups its pages into **Diagnose**, **Optimize**, **Runtime**, **Results** and, when the Open World module is installed, **Open World**:

| Page | Purpose & Workflow |
| :--- | :--- |
| **Overview** | Displays the main Health Score radial gauge, projected score after Safe fixes, platform budget consumption bars (draw calls, triangles, VRAM), recommended next steps, and top bottlenecks. |
| **Scene Doctor** | The primary audit interface. Groups detected issues by rule category. Provides search, severity filters, individual fixes, rule-wide batch fixes, and false-positive ignore options. The `⋯` menu exposes **Session History**, **Revert**, **Export Report**, and **Audit Build Scenes**. |
| **Mesh Combiner** | Merges static meshes by spatial grid cells with texture atlasing and builds HLOD proxies (including objects with LODGroups, with baked proxy materials). |
| **Mesh & Colliders** | Hosts the Burst-compiled Quadric Error Metrics (QEM) decimator, automated LOD chain generator, shadow proxies, mesh repair utilities, and low-poly collider generation. |
| **Culling & Impostors** | Manages layer-based distance culling, size-based culling, one-click occlusion culling bakes, and octahedral impostor baking. |
| **Memory Shield** | Configures zero-allocation object pooling and the global particle VFX budget limiter, complete with live Play Mode telemetry graphs. |
| **Results** | Visualizes before/after optimization metrics, measured FPS improvements, interactive swipe comparisons, and historical benchmark logs. |
| **Open World HLOD** *(Open World)* | Multi-level HLOD build, HLOD Controller setup, far layer export, and batch builds. See [Open World & Large Worlds](/docs/fuzzyoptimizer/open-world/). |
| **Settings** | Manages platform budget thresholds, World shift mode, exclusions, enables/disables any of the 56 audit rules, configures editor integration flags, and sets up automated Player Build Check gates. |

:::tip[Custom Pages]
Your own tools can add pages to the sidebar by implementing `IDashboardPageProvider`. See [Writing Custom Rules: Custom Dashboard Pages](/docs/fuzzyoptimizer/custom-rules/#5-custom-dashboard-pages).
:::

---

## How Metrics Are Calculated

In Edit Mode, metrics are **calculated through precision estimation from the perspective of the active `MainCamera`**. The data collector accounts for camera frustum bounds, layer cull distances, and active LOD group transitions to deliver consistent, reproducible metrics across scans:

- **Draw Calls & Batches:** Accounts for the main camera forward/deferred pass plus shadow caster passes. Accurately simulates the effects of Static Batching, GPU Instancing, the SRP Batcher, and the GPU Resident Drawer.
- **Visible Triangles, Vertices, and SetPass Calls:** Evaluated strictly for renderers visible within the camera frustum.
- **Texture VRAM:** Aggregates unique texture memory consumed by materials visible to the active camera.

:::tip[True Play Mode Frame Times]
Edit-mode numbers represent camera-frustum estimates. To record physical frame times, CPU/GPU thread timings, and microsecond draw calls, run [Optimize & Measure FPS](/docs/fuzzyoptimizer/one-click-optimize/#optimize--measure-fps-automated-benchmark), which launches automated Play Mode benchmarks.
:::

---

## Scene View Heatmap

Access via **`Window > Fuzzy Logic Labs > FuzzyOptimizer > Scene View Heatmap`** or through the **FuzzyOptimizer Heatmap** overlay button in the Scene View toolbar.

The heatmap tints scene objects using visual false-color gradients and pins informative diagnostic badges on the worst offenders:

| Mode | Diagnostic Color Visualization |
| :--- | :--- |
| **Triangle Density** | Evaluates triangles per square meter ($m^2$) of surface area on a logarithmic scale relative to viewport visibility. Hot red identifies microscopic polygons and dense geometry. |
| **Draw Calls** | Visualizes draw calls per renderer based on submesh/material count: **Green** (1 call), **Yellow** (2–3 calls), **Red** (5+ calls). |
| **Shadow Casters** | Highlights shadow casters: **Red** identifies tiny objects casting shadows below the platform size threshold; **Yellow** identifies larger shadow casters. |
| **Transparency** | Highlights transparent and alpha-tested geometry (overdraw cost). Deeper red indicates larger screen coverage and high blend overhead. |
| **Audit Issues** | Displays the worst Scene Doctor issue for each object: **Red** (Critical), **Yellow** (Warning), **Green** (Info). Requires running an audit scan first. |

---

## Hierarchy Issue Icons

When enabled, FuzzyOptimizer marks problematic GameObjects directly in the Unity Hierarchy window with clear color-coded severity badges:

- **Hover:** Displays a tooltip listing all issues associated with that GameObject.
- **Click:** Opens the FuzzyOptimizer Dashboard, navigates to Scene Doctor, and filters directly to that object's issue.
- **Toggle:** Easily enabled or disabled via `Window > Fuzzy Logic Labs > FuzzyOptimizer > Hierarchy Issue Icons` or in the dashboard **Settings** tab.

---

## Cleaning Up Generated Assets

When running mesh combining, texture packing, or LOD generation, assets are written cleanly to `Assets/FuzzyOptimizer_Generated/`. Scene-bound output (HLOD, combined meshes) goes into a folder per scene, `Assets/FuzzyOptimizer_Generated/<Scene>/<Kind>/`, so streamed tile scenes stay self-contained. If you subsequently delete combined objects or roll back experimental setups outside the session manager, orphaned files can accumulate.

Select **`Assets > Fuzzy Logic Labs > FuzzyOptimizer > Clean Up Unused Generated Assets`** to perform an instant asset dependency audit. Any generated file not referenced by any scene or prefab in your project is identified and safely moved to the OS Trash after your explicit confirmation.

