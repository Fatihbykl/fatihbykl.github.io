---
title: "12. FAQ & Troubleshooting"
description: "Frequently asked questions, common troubleshooting scenarios, runtime caveats, and customer support channels."
slug: docs/fuzzyoptimizer/faq
---

[← Previous: Showcase Scene](/docs/fuzzyoptimizer/showcase-scene/) | [Next: Open World & Large Worlds →](/docs/fuzzyoptimizer/open-world/)

---

## General Questions

### Does FuzzyOptimizer modify my raw source asset files?
**No.** Automated import fixes modify only Unity's asset importer settings stored within corresponding `.meta` files. Source PNG, TGA, FBX, OBJ, and WAV files remain completely untouched on disk. Texture resolution clamps and compression formats apply strictly as overrides for the active build target platform. Furthermore, optimization tools save all newly generated meshes and materials to `Assets/FuzzyOptimizer_Generated/` while merely disabling source renderers.

### Can every optimization change be undone?
**Yes.** Every single batch operation—whether executed via an individual fix, a rule group, the One-Click pipeline, or a specialized tool—is committed as a journaled session in **History**. You can roll back sessions at any time, even after restarting the Unity Editor. See [History & Revert](/docs/fuzzyoptimizer/scene-doctor/#history--revert-system) for technical details and the few irreversible exceptions (e.g. missing script removal).

### Is the Built-in Render Pipeline fully supported?
**Yes.** While modern development leans heavily toward the Universal Render Pipeline (URP), FuzzyOptimizer fully supports Built-in. The synchronized texture atlas packer natively handles Built-in `Standard` shaders, and pipeline-aware rules automatically inspect Quality Settings rather than URP pipeline assets.

### Which Unity versions are supported?
Unity **2022.3 LTS to Unity 6.6**, in URP (14 – 17) and Built-in. Unity 6-only features (GPU Resident Drawer and GPU occlusion setup) appear automatically on Unity 6 with URP.

### Does FuzzyOptimizer introduce runtime code or overhead into my builds?
**Only the specific runtime components you deliberately choose to add to your scenes**, plus the components the tools generate (impostor, shadow proxy and HLOD markers, which have no update loop). Components like `ZeroAllocPoolManager`, `GlobalVFXBudgetLimiter`, and `LayerDistanceCuller` reside in the runtime assembly (`FuzzyOptimizer.Runtime`); the HLOD Controller lives in `FuzzyOptimizer.OpenWorld.Runtime`. All diagnostic rules, Scene Doctor heuristics, mesh combiners, and dashboard interfaces live strictly in editor assemblies (`FuzzyOptimizer.Editor`) and are completely excluded from final player builds.

---

## Scores & Diagnostic Numbers

### Why do dashboard metrics differ slightly from the Unity Stats window?
Dashboard numbers are **calculated via edit-mode frustum estimation from the perspective of the `MainCamera`**. This ensures metrics remain consistent, deterministic, and comparable between successive scans without relying on variable GPU refresh rates or editor viewport resolution changes. For physical, microsecond-accurate runtime frame times, utilize the automated **Optimize & Measure FPS** Play Mode benchmark.

### The dashboard reports "No main camera found".
Tag your primary scene camera with the native Unity tag **`MainCamera`**. Camera-based metric calculations, frustum evaluations, and culling rules require a reference camera.

### The Health Score changed very little after fixing dozens of issues.
Health score penalties are capped at a maximum of **$-20$ points per category** to prevent a single noisy rule from drowning out other subsystems. Conversely, platform budget overruns (excessive draw calls, dense polygon counts, and VRAM bloat) contribute up to **$-75$ penalty points**. If your score remains low, your scene is significantly exceeding platform hardware budgets: utilize Mesh Combining, Burst LOD Generation, Culling, or Texture Clamps to resolve the budget overruns.

---

## Fixes & Optimization Tools

### A fix broke a C# script that reads raw mesh or texture data at runtime.
If your gameplay code accesses `Mesh.vertices` or calls `Texture2D.GetPixels()`, those specific assets require CPU Read/Write flags to remain enabled. Simply open Scene Doctor `⋯` > **History**, revert the changes for that rule, and add an **Ignore** entry for that specific asset. When using One-Click Optimize, toggle off **Step 13: Mesh and texture memory flags**.

### Combined objects appear frozen when moving.
The Smart Mesh Combiner is designed exclusively for static, non-moving environment geometry. If dynamic objects (bearing scripts or physics bodies) are merged into a combined mesh, they can no longer move independently. Ensure **Include Non-Static** is unchecked. To recover the objects, select the combined root and click **Revert** on its `CombinedMeshGroup` component.

### Why were some materials excluded from the texture atlas?
Materials utilizing **tiled UV coordinates** (UV coordinates extending outside the 0–1 coordinate space), transparent blending, or alpha-tested cutouts are intentionally excluded from atlasing. They automatically retain their original materials and submeshes to prevent visual tiling artifacts.

### My background occlusion culling bake was interrupted.
Entering Play Mode in the Unity Editor automatically aborts any active occlusion culling bake. When using **Optimize & Measure FPS**, the benchmark handles this by waiting for the bake to complete before entering Play Mode. If you started a bake manually, allow it to finish before entering Play Mode.

### Generated assets are accumulating in the project.
Navigate to **`Assets > Fuzzy Logic Labs > FuzzyOptimizer > Clean Up Unused Generated Assets`**. The utility scans your project and safely trashes any generated mesh, texture, or material no longer referenced by active scenes or prefabs.

### "FuzzyOptimizer: … is not available in Play Mode".
Optimizations, One-Click and Scene Doctor fixes only run in Edit Mode. In Play Mode, scene changes would be applied to the running copy and lost when you stop, while asset and project setting changes would stay. Stop Play Mode and run it again. *Optimize & Measure FPS* handles Play Mode on its own, but must be started from Edit Mode.

### LOD transitions pop instead of fading.
Generated LODGroups use cross-fade, which URP renders only when **LOD Cross Fade** is enabled on the URP Asset. The `rendering.lod-crossfade-disabled` rule finds and fixes this. The Built-in *Standard* shader cannot dither; FuzzyOptimizer's proxy and impostor shaders can in both pipelines.

### HLOD proxies or impostors look darker or brighter than the originals.
Proxies are lit by light probes. If the originals are lightmapped and the scene has no light probes, proxies receive only ambient light. Add a Light Probe Group over the area and bake lighting (rule `lighting.proxy-lightmap-mismatch`).

---

## Large & Streamed Worlds

### My world uses a floating origin (or World Streamer's World Mover). What changes?
Turn on **Settings › Large worlds › World shift mode** (known movers are also detected automatically). FuzzyOptimizer then never marks generated objects *Batching Static* and does not bake occlusion, because both are stored in world space and would stay behind when the world shifts. Use GPU occlusion culling (Unity 6, URP) instead. See [Open World: Floating Origin](/docs/fuzzyoptimizer/open-world/#floating-origin--moving-world).

### Objects appear in the wrong place after the origin shifts.
They are statically batched. Turn off static batching for the build target (rule `rendering.static-batching-moving-world` does it) or clear the *Batching Static* flag on them, and rebuild HLODs with World shift mode or *Moving world* on.

### I use GPU Instancer. Will FuzzyOptimizer interfere with it?
No. Components whose names start with `GPUInstancer` or `GPUI` are excluded by default (**Settings › Exclusions**): their objects are never combined, put into HLODs or changed by fixes. Unity's GPU Resident Drawer and GPU Instancer can run side by side; objects drawn by GPU Instancer are not occlusion culled by Unity.

### There is a short hitch when a new region loads.
Usually this is the streamer, not FuzzyOptimizer: loading several scenes in the same frame, or a high `Application.backgroundLoadingPriority`, makes Unity integrate many objects in one frame. Load one scene at a time at `ThreadPriority.BelowNormal`, and keep tile scenes small. In the editor, an open Hierarchy window and the Game view add extra spikes that do not exist in a player build, so measure hitches in a build.

### FPS dropped right after optimizing in Play Mode.
Measurements taken while an occlusion bake, the GPU Resident Drawer warm-up or shader compilation is still running are not representative. Optimize in Edit Mode (FuzzyOptimizer 2.0 enforces this), wait for background work to finish, then measure, ideally with *Optimize & Measure FPS* or in a player build.

### Do I have to rebuild HLODs after editing a tile?
Yes, but only changed cells are rebuilt when *Incremental* is on (default). For many tiles, use **Batch build** or the [command line](/docs/fuzzyoptimizer/open-world/#5-batch-and-command-line-builds).

---

## Continuous Integration & CLI

### The CLI command exits with code 2.
Exit code 2 denotes an argument syntax error or an unhandled exception. Verify that your `-fuzzyProfile` matches a recognized platform (`Mobile`, `StandaloneVR`, `DesktopMid`, `DesktopHigh`, `Custom`). Check the generated editor log for lines starting with `[FuzzyOptimizer CLI]`.

### The CLI audit reports 0 scenes inspected.
When passing `-fuzzyScenes build` (the default mode), FuzzyOptimizer audits only scenes that are actively checked and enabled in Unity's **Build Settings**. Either ensure your scenes are added to Build Settings, or pass `-fuzzyScenes all` or an explicit list of paths (`-fuzzyScenes "Assets/Scenes/Level1.unity;Assets/Scenes/Level2.unity"`).

---

## Customer Support & Community

If you encounter unexpected behavior or need assistance with complex scene configurations, our support team is here to help:

- **Discord Community:** [Join the Fuzzy Logic Labs Discord](https://discord.gg/CGpunqn49e)
- **Direct Email Support:** [devbayk@gmail.com](mailto:devbayk@gmail.com)

**When submitting a support ticket, please include:**
1. Unity editor version and active render pipeline (URP or Built-in).
2. The self-contained `report.html` generated via Scene Doctor `⋯` > **Export Report**.
3. Any console warnings or errors prefixed with `[FuzzyOptimizer]`.

