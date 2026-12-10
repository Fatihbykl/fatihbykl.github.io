---
title: "06. Optimization Tools Suite"
description: "Smart Mesh Combiner, Texture Atlas, HLOD Builder with proxy baking, seam-aware Burst QEM Decimator, Auto LOD, Octahedral Impostors, Shadow Proxies and GPU occlusion setup."
slug: docs/fuzzyoptimizer/tools
---

[← Previous: One-Click Optimize](/docs/fuzzyoptimizer/one-click-optimize/) | [Next: Runtime Components →](/docs/fuzzyoptimizer/runtime-components/)

---

## Overview

FuzzyOptimizer provides a standalone suite of professional optimization tools accessible directly from their respective tabs in the Dashboard. All tools:
- Operate on the active scene selection.
- Execute within the atomic, revertible session framework.
- Write generated meshes, materials, and atlases cleanly into `Assets/FuzzyOptimizer_Generated/` (scene-bound output in a folder per scene, `<Scene>/HLOD`, `<Scene>/Combined`).
- Skip objects matched by **Settings › Exclusions** or under an **Exclude From Optimization** component.
- Run in Edit Mode only (they refuse to run while Play Mode is active).
- Respect **World shift mode**: generated objects are not marked *Batching Static* when the world moves at runtime.
- Can be called from scripts with a `ToolRunOptions` argument (no dialogs, no selection changes). See [Automation API](/docs/fuzzyoptimizer/reports-ci/#automation-api-toolrunoptions).

---

## 1. Smart Mesh Combiner

**Dashboard Tab:** Mesh Combiner  
**C# API:** `FuzzyLogicLabs.FuzzyOptimizer.Editor.Combiner.SmartMeshCombiner`

Merges static renderers into unified spatial meshes organized by grid cells, producing a single submesh per distinct material.

- **Non-Destructive Architecture:** The original source GameObjects and renderers are merely disabled—not destroyed. Colliders, custom scripts, audio sources, and child transforms remain completely intact and active.
- **Data Integrity:** Fully preserves vertex normals, tangents, UV2 channels, and vertex colors. Correctly handles mirrored, negatively scaled objects and auto-generates lightmap UVs when necessary.
- **Spatial Grid Cells:** Segmenting merges by spatial cells ensures that frustum and occlusion culling continue to work efficiently in large outdoor scenes.
- **Reversible:** Combined root objects receive a `CombinedMeshGroup` component. Clicking **Revert** on this component instantly restores the hidden original renderers and offers to purge generated assets.

| Option | Default | Description |
| :--- | :--- | :--- |
| **Group Name** | `CombinedGroup` | Name assigned to the generated root GameObject. |
| **Use Atlas** | `true` | Packs compatible Lit/Standard materials into a single shared atlas material. |
| **Atlas Size** | `2048` | Resolution for generated texture atlases. |
| **Cell Size** | `0` (Whole Selection) | Spatial grid cell size in meters; set to `0` to combine the entire selection into one mesh. |
| **Save Prefab** | `true` | Exports the combined hierarchy as a reusable prefab asset under `Assets/FuzzyOptimizer_Generated/Combined/`. |
| **Include Non-Static** | `false` | Merges objects marked with animators, scripts, or non-kinematic rigidbodies. Disabled by default to prevent freezing dynamic objects. |

Renderers inside LODGroups are skipped by the combiner, because merging them would break their LOD switching. Use the [HLOD Builder](#3-hierarchical-lod-hlod-builder) for areas with LODGroups.

---

## 2. Synchronized Lit Texture Atlas Packing

**C# API:** `FuzzyLogicLabs.FuzzyOptimizer.Editor.Combiner.URPTextureAtlasPacker`

Utilized by both the Smart Mesh Combiner and the HLOD Builder. Rather than packing diffuse textures alone, this engine packs **all synchronized channels of URP Lit and Built-in Standard shaders into pixel-aligned atlas sets**:
- **Albedo Map** (multiplied by material tint color)
- **Normal Map** (correctly reoriented and packed)
- **Metallic / Smoothness Map**
- **Occlusion Map**
- **Emission Map**

Primary features:
- **MaxRects Bin Packing:** Employs optimal 2D bin packing; slot allocations match the source texture resolution (single-color materials allocate a minimal 64 px tile).
- **Edge Dilation:** Extends border pixels into padding zones to prevent mipmap color bleeding at glancing camera angles.
- **GPU Resampling:** Resamples textures via GPU blits; source textures **do not require Read/Write** to be enabled in import settings.
- **Automatic UV Remapping:** Vertex UV0 coordinates are mathematically remapped to the exact UV sub-rect of the atlas slot.
- **Intelligent Fallback:** Tiled materials (UV coordinates outside the 0–1 range), transparent shaders, and alpha-clipped cutout materials are skipped automatically and retain their distinct submeshes and materials.

Assets are written to `Assets/FuzzyOptimizer_Generated/Atlases/`.

---

## 3. Hierarchical LOD (HLOD) Builder

**Dashboard Tab:** Mesh Combiner  
**C# API:** `FuzzyLogicLabs.FuzzyOptimizer.Editor.Combiner.HLODBuilder.Build(roots, HLODOptions, ToolRunOptions)`

Designed for large, open-world environments. The HLOD builder groups static renderers, **including objects that already have LODGroups**, into spatial grid cells and equips each cell with a cross-fading `LODGroup`:
- **LOD0:** The original full-detail scene renderers (visible when the camera is up close).
- **LOD1:** A single, simplified proxy mesh representing the entire cell. With *Bake*, it has one baked material, so thousands of distant draws become one draw call.
- **Culled:** Completely culled when the cell covers less than the cull screen height.

| Option | Default | Description |
| :--- | :--- | :--- |
| **Cell Size** | `50 m` | Grid dimensions; each cell becomes a single distant proxy draw call. |
| **Proxy Ratio** | `0.15` (15%) | Percentage of original triangles retained in the simplified proxy. |
| **Proxy Screen Height** | `0.25` (25%) | Transition screen height threshold where the cell switches from LOD0 to the proxy. |
| **Cull Screen Height** | `0.01` (1%) | Screen height threshold below which the cell is culled completely. |
| **Existing LODGroups** | *Use lowest LOD* | *Use lowest LOD*, *Specific LOD* (with *LOD level for the proxy*) or *Leave alone* (1.x behaviour). |
| **Leave objects out of proxies below screen height** | `0.002` | Objects smaller than this where their cell switches (about 2 pixels at 1080p) are not merged into the proxy. `0` keeps everything. |
| **Proxy Materials** | *Bake (1 draw call)* | *Bake*: one baked texture and material per proxy (`FuzzyOptimizer/Proxy`). *Atlas*: shared atlas for Lit/Standard materials. *Keep materials*: one submesh per source material. |
| **Proxies Cast Shadows** | `false` | Usually off: proxies are drawn beyond the shadow distance. |

**Objects with LODGroups.** Unity cannot nest LODGroups, so the builder lowers the culling height of each source LODGroup so it disappears exactly where its cell switches to the proxy. The original heights are stored on the `HLODRoot` and restored by **Remove HLOD**. Source LODGroups that already cull before the switch keep their authored settings and stay out of the proxy.

**Proxy material baking.** With *Bake*, the proxy is unwrapped and the albedo, alpha and metallic/smoothness of its sources are rendered into a texture (default *6 texels per meter*, `64`–`2048 px`, with dilated seams). Custom shaders are read through the usual property names (`_BaseMap`, `_MainTex`, `_BaseColor`, `_Color`, `_Cutoff`, `_Metallic`, `_Smoothness`/`_Glossiness`); anything else bakes as its main texture and color.

**One root per scene.** When the selection spans several open scenes, each scene gets its own HLOD root, so no scene references another.

The root object receives an `HLODRoot` component. Deleting this root or clicking Remove HLOD restores the original renderers and LODGroups. Output: `Assets/FuzzyOptimizer_Generated/<Scene>/HLOD/`.

:::tip[Open Worlds]
For multi-level HLOD (cells → groups → impostors), runtime CPU savings with the HLOD Controller, a far layer for scene streamers and batch builds, see [Open World & Large Worlds](/docs/fuzzyoptimizer/open-world/).
:::

---

## 4. Mesh Decimator (Burst QEM)

**Dashboard Tab:** Mesh & Colliders  
**C# API:** `QEMDecimator.Decimate(mesh, targetRatio)` / `QEMDecimator.DecimateBatch(meshes, ratios, options)` (namespace `FuzzyLogicLabs.FuzzyOptimizer.Editor.Geometry`)

Implements high-performance Quadric Error Metric (QEM) edge collapse simplification based on Garland & Heckbert's algorithm, compiled with the **Unity Burst Compiler** into parallel C# Jobs.

- **Seam-Aware Simplification (2.0):** UV seams and hard (split-normal) edges no longer block simplification. Interior vertices collapse onto seams, and a seam vertex slides along its seam together with its twin on the other side, so the mesh never cracks. Hard-edged and UV-split meshes now reduce properly: at 25 %, a cylinder goes from 80 to 20 triangles and a capsule from 832 to 208. Corners where three or more faces meet stay, so a plain box keeps its 12 triangles.
- **Crack-Free Boundary Locking:** Open surface borders and non-manifold edges stay locked, so simplified meshes never tear.
- **Options:** `QEMDecimator.Options.Default` (seam-aware), `Options.Conservative` (1.x behaviour: seams fully locked) and `Options.Collision` (geometry only, for collision meshes).
- **Full Vertex Channel Preservation:** Retains submesh structures, vertex normals, tangents, secondary lightmap UVs, and vertex color channels.
- **Multithreaded Batch Decimation:** Can simplify dozens of unique meshes simultaneously across CPU worker threads without editor hitches.

Assets are written to `Assets/FuzzyOptimizer_Generated/Decimated/`.

---

## 5. Auto LOD Chain Generator

**Dashboard Tab:** Mesh & Colliders  
**C# API:** `AutoLODGenerator.GenerateLODChain(gameObject, lod1Ratio, lod2Ratio)`

Generates complete LOD chains with a single click:
1. Generates LOD1 (default 50% triangles) and LOD2 (default 25% triangles) meshes using the Burst QEM decimator.
2. Instantiates child objects with configured renderers matching the parent's material and lighting settings.
3. Configures a standard Unity `LODGroup` component with pre-tuned screen transition percentages and **cross-fade** transitions (enable *LOD Cross Fade* on the URP Asset; the `rendering.lod-crossfade-disabled` rule checks it).
4. **Mesh Instance Sharing:** If multiple selected objects share identical mesh assets, the generator simplifies the mesh once and shares the resulting LOD assets across all instances.

Assets are written to `Assets/FuzzyOptimizer_Generated/LODs/`.

---

## 6. Collider Optimizer

**Dashboard Tab:** Mesh & Colliders  
**C# API:** `FuzzyLogicLabs.FuzzyOptimizer.Editor.Geometry.ColliderOptimizer`

Replaces performance-heavy `MeshCollider` components with optimized physics alternatives:

- **Intelligent Primitive Fitting:** Analyzes the target mesh. If the mesh is watertight and its bounding volume fill ratio is between 80% and 110%, it replaces the MeshCollider with an ultra-fast **Box, Sphere, or Capsule Collider**.
- **Non-Convex Low-Poly Proxies:** If primitive fitting is not suitable (such as hollow archways, open doorways, or complex terrain props), it generates a simplified, decimated collision mesh. For static geometry, the proxy remains **non-convex**, preserving doorways and interior walkthrough spaces.
- **Empty Collider Removal:** Automatically detects and removes unassigned or broken MeshColliders.

Assets are written to `Assets/FuzzyOptimizer_Generated/Colliders/`.

---

## 7. Mesh Repair Tools

**Dashboard Tab:** Mesh & Colliders  
**C# API:** `FuzzyLogicLabs.FuzzyOptimizer.Editor.Geometry.MeshRepairTools`

A collection of non-destructive mesh fixing utilities:

| Tool | Operation |
| :--- | :--- |
| **Weld Vertices** | Merges duplicate vertices sharing position and normal within a threshold distance (default `0.001 m`), repairing fragmented geometry. |
| **Recalculate Normals** | Computes face-angle weighted normals for smooth, artifact-free surface shading. |
| **Invert Normals** | Reverses triangle winding order and vertex normals to fix inside-out or inverted meshes. |
| **Generate UV2** | Computes an un-warped secondary UV channel required for lightmap baking on procedural meshes. |

Cleaned mesh assets are saved to `Assets/FuzzyOptimizer_Generated/Repaired/`.

---

## 8. Culling Tools

**Dashboard Tab:** Culling & Impostors

### Layer Distance Culling
Attaches the high-performance `LayerDistanceCuller` component to the camera. It configures native Unity `Camera.layerCullDistances` with spherical culling, eliminating distant prop draws without runtime script overhead. See [Runtime Components: LayerDistanceCuller](/docs/fuzzyoptimizer/runtime-components/#layerdistanceculler).

### Size-Based Culling
**C# API:** `SizeCullingTool`  
Enables distance culling for small environment props without modifying layer assignments. Attaches a lightweight single-level `LODGroup` with a configured cull screen height. When the object covers less than the threshold on screen, it is culled natively by the rendering engine.

### One-Click Occlusion Culling
**C# API:** `OcclusionSetupTool.SetupAndBake()`  
Automatically tags all static environment geometry as occluders and occludees, enables occlusion culling on the camera, and triggers an asynchronous background occlusion bake with platform-appropriate voxel parameters.

:::caution[Moving Worlds]
Baked occlusion data is stored in world space for the scenes open during the bake. With a floating origin or independently streamed tile scenes it culls the wrong objects. Use [GPU occlusion](#11-gpu-resident-drawer--gpu-occlusion-unity-6-urp) instead.
:::

---

## 9. Octahedral Impostors

**Dashboard Tab:** Culling & Impostors  
**C# API:** `FuzzyLogicLabs.FuzzyOptimizer.Editor.Impostor.OctahedralImpostorBaker.Bake(targets, ImpostorBakeOptions, ToolRunOptions)`

Bakes distant trees, rocks, buildings and landmarks into an atlas of views from every direction. A single quad, turned to the camera **in the shader** (no scripts), shows the matching views blended together, lit by the main light and ambient, so a distant object costs one tiny draw.

- **Added as the last LOD level** of the object's `LODGroup` (one is created when missing), with cross-fade.
- **Shared assets:** identical objects (same prefab or meshes) share one `ImpostorAsset`.
- **Shader:** `FuzzyOptimizer/Impostor` for URP and Built-in: blending of the three nearest views, alpha clipping, shadow casting, cross-fade, SRP Batcher and GPU instancing.
- **Remove Impostors** deletes the impostor LOD levels again.

| Option | Default | Description |
| :--- | :--- | :--- |
| **Views** | `12 x 12` | `8 x 8`, `12 x 12` or `16 x 16`. More views give smoother transitions between angles but less resolution per view. |
| **Atlas size** | `2048 px` | `1024`, `2048` or `4096 px`. |
| **Directions** | *Upper hemisphere* | *Upper hemisphere* doubles the resolution for objects never seen from below; *Full sphere* for floating or flying objects. |
| **Impostors cast shadows** | `true` | The impostor quad casts an alpha-clipped shadow. |

Assets are written to `Assets/FuzzyOptimizer_Generated/Impostors/`.

:::note[Legacy Billboards]
The 1.x `BillboardBaker` (single quad and 8-directional billboards with `BillboardRotator` / `MultiAngleBillboard`) is obsolete. Existing billboards keep working; bake new ones as octahedral impostors.
:::

---

## 10. Shadow Proxies

**Dashboard Tab:** Mesh & Colliders  
**C# API:** `FuzzyLogicLabs.FuzzyOptimizer.Editor.Geometry.ShadowProxyGenerator.Generate(targets, ShadowProxyOptions, ToolRunOptions)`

Every realtime shadow pass (each cascade, each shadowed light) draws the full-detail mesh again. A shadow proxy replaces it with a decimated **Shadows Only** twin and turns shadow casting off on the visible mesh, cutting shadow triangles without changing what you see.

- **LODGroups:** one proxy, made from the lowest LOD, is shared by every LOD level.
- **Shared meshes:** objects with the same mesh share one shadow mesh.
- **Alpha-clipped materials** keep their cutout material on the proxy.
- **Remove** restores shadow casting on the originals and deletes the proxies (the `ShadowProxy` component remembers the original settings).

| Option | Default | Description |
| :--- | :--- | :--- |
| **Shadow mesh triangles** | `0.25` | Fraction of the source triangles kept in the shadow mesh. |
| **Skip below triangles** | `500` | Objects with fewer triangles are left alone. |

The `shadows.heavy-caster` rule finds candidates (1,500+ triangles on Mobile/VR, 4,000+ on Desktop Mid, 8,000+ on Desktop High) and fixes them with one click. Assets are written to `Assets/FuzzyOptimizer_Generated/ShadowProxies/`.

---

## 11. GPU Resident Drawer & GPU Occlusion (Unity 6, URP)

**Where:** Scene Doctor rule `culling.gpu-occlusion` and One-Click step *GPU Resident Drawer and GPU occlusion culling*

Unity 6's **GPU Resident Drawer** draws compatible MeshRenderers with GPU instancing, cutting the CPU cost per renderer, and its **GPU occlusion culling** hides objects behind others using the previous frame's depth. It needs **no bake**, so it keeps working with streamed scenes and a floating origin, where baked occlusion fails.

FuzzyOptimizer checks and sets up everything it needs:

| Check | Fix |
| :--- | :--- |
| GPU Resident Drawer off | *Enable GPU Resident Drawer* (Instanced Drawing) on the URP Asset. |
| GPU occlusion off | *Enable GPU Occlusion Culling* on the URP Asset. |
| Renderer not Forward+ | *Use Forward+* on the URP renderer. |
| BatchRendererGroup variants stripped | *Keep BRG Variants* in Graphics Settings. Without them the drawer silently falls back to regular rendering in builds. |
| Static batching on | Advice: statically batched renderers are not drawn by the GPU Resident Drawer. |
| GPU Instancer present | Advice: both can run side by side; keep GPU Instancer prototypes in Exclusions. Objects drawn by GPU Instancer are not occlusion culled by Unity. |

The rule appears for large scenes (3,000+ renderers on desktop, 1,500+ on Mobile/VR) and always in World shift mode. It is not available on Unity 2022.3 or in the Built-in Render Pipeline.
