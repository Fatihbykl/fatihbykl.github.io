---
title: "14. Release Notes"
description: "What's new in FuzzyOptimizer 2.0: Open World module, HLOD over LODGroups, octahedral impostors, shadow proxies, GPU occlusion and floating origin safety."
slug: docs/fuzzyoptimizer/release-notes
---

[← Previous: Open World & Large Worlds](/docs/fuzzyoptimizer/open-world/) | [Back to Overview →](/docs/fuzzyoptimizer/)

---

## 2.0.0

FuzzyOptimizer 2.0 is built for large and streamed worlds: tens of thousands of renderers, tile scenes loaded by a streamer, a floating origin, and objects drawn by GPU Instancer. See [Open World & Large Worlds](/docs/fuzzyoptimizer/open-world/) for a guided tour.

### Added

- **Open World module** in separate assemblies:
  - multi-level HLOD (cells → HLOD Volume/grid groups → impostors);
  - **HLOD Controller**: time-sliced detail deactivation, hysteresis, L1/L2 cross-fade;
  - **far layer** export with region hand-off for scene streamers (World Streamer 2 and others);
  - **batch builds** and command line (`OpenWorldCLI.BuildHLOD`);
  - **Open World** dashboard page;
  - **Open World Port** demo (about 18,000 renderers).
- **HLOD over existing LODGroups** (lowest or a specific LOD). Source LODGroups are matched to the cell switch distance and restored on Remove.
- **Incremental HLOD rebuilds** using per-cell hashes.
- **Proxy material baking**: one material and one draw call per proxy (`FuzzyOptimizer/Proxy`).
- **Octahedral impostors** (`FuzzyOptimizer/Impostor`, URP + Built-in, shadows, cross-fade), replacing billboards.
- **Shadow proxies** and the `shadows.heavy-caster` rule.
- **7 new Scene Doctor rules**: GPU occlusion setup (Unity 6 URP), LOD cross-fade, proxy lighting, static batching in a moving world, baked occlusion in a moving world, floating origin detected, heavy shadow casters.
- **World shift mode** (floating origin safety), `FuzzyOrigin` and **Floating Origin Watcher**.
- **Moving world detection**. Floating origin components and World Streamer's World Mover are detected from the scene and treated as World shift mode. The new *Floating Origin Detected* rule offers to turn the setting on.
- **Moving world** option for Open World builds: no *Batching Static* proxies when tiles are moved at runtime.
- **One-Click step** *GPU Resident Drawer and GPU occlusion culling* (Balanced).
- **Exclusions**: components, tags, layers, paths and the **Exclude From Optimization** component.
- Generated assets are organised per scene.
- Public automation API with `ToolRunOptions`.
- Dashboard extension point `IDashboardPageProvider`.

### Changed

- **Seam-aware mesh simplification** for AutoLOD, HLOD proxies and shadow proxies. Interior vertices collapse onto seams, and seam vertices slide along them together with their twin. Hard-edged and UV-split meshes now simplify without cracks: at 25 %, a cylinder goes from 80 to 20 triangles and a capsule from 832 to 208. `QEMDecimator.Options.Conservative` keeps the previous behaviour.
- **HLOD keeps proxies leaner.** Source LODGroups that already cull before their cell switches are left unchanged and out of the proxy. Objects smaller than *Leave objects out of proxies below screen height* at the switch are also left out. In the Open World Port demo, L1 proxy triangles fell from 183k to 41k, and drawn triangles fell by 20–67 % per view.
- Generated LODGroups use **cross-fade**.
- HLOD builds **one root per scene**, so there are no cross-scene references.
- Optimizations, One-Click and Optimize & Measure **no longer run in Play Mode**. Scene changes would have hit the running copy and been lost, while asset and project setting changes stayed.
- `BillboardBaker` is obsolete; use `OctahedralImpostorBaker`.

### Fixed

- Several tools changed the selection when run from scripts.
- The demo tile streamer started several scene loads in one frame, stalling the main thread. It now loads one scene at a time at below-normal priority.

### Upgrading from 1.x

- Existing HLODs, combined meshes and LODs keep working. To get LODGroup support, baked proxy materials and the leaner proxies, select the HLOD root, **Remove HLOD**, and build again.
- If your project uses a floating origin, turn on **Settings › Large worlds › World shift mode** before optimizing.
- If you use GPU Instancer or a networking package, check **Settings › Exclusions**. The defaults already cover `GPUInstancer`, `GPUI`, `NetworkObject` and `NetworkIdentity`.
- Billboards made with 1.x keep working, but new impostors should be baked as **Octahedral impostors**.

---

## 1.0.0

- Initial release.
