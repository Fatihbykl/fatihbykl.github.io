---
title: "13. Open World & Large Worlds"
description: "Multi-level HLOD with a runtime controller, far layer for scene streamers, floating origin safety, exclusions, batch builds and the Open World Port demo."
slug: docs/fuzzyoptimizer/open-world
---

[← Previous: FAQ & Troubleshooting](/docs/fuzzyoptimizer/faq/) | [Next: Release Notes →](/docs/fuzzyoptimizer/release-notes/)

---

## Overview

FuzzyOptimizer 2.0 adds a set of features for large and streamed worlds: MMO maps, open worlds split into tile scenes, scenes with tens of thousands of renderers. Everything works in Unity 2022.3 – 6.6, in URP and Built-in.

| Feature | Where | Module |
| :--- | :--- | :--- |
| HLOD over objects that already have LODGroups | Dashboard › Mesh Combiner › HLOD | Base |
| Proxy material baking (1 draw call per proxy) | HLOD / Mesh Combiner | Base |
| Octahedral impostors | Dashboard › Culling & Impostors | Base |
| Shadow proxies | Dashboard › Mesh & Colliders | Base |
| GPU Resident Drawer & GPU occlusion setup (Unity 6, URP) | Scene Doctor / One-Click | Base |
| World shift mode (floating origin safety) | Dashboard › Settings › Large worlds | Base |
| Exclusions (GPU Instancer, networked objects …) | Dashboard › Settings › Exclusions | Base |
| Multi-level HLOD (L1 cells, L2 groups, L3 impostors) | Dashboard › OPEN WORLD › Open World HLOD | Open World |
| HLOD Controller (CPU savings at runtime) | Main camera | Open World |
| Far layer for scene streamers (World Streamer 2 and others) | Open World HLOD › Far layer | Open World |
| Batch builds & command line | Open World HLOD › Batch build | Open World |

The **Open World module** lives in its own assemblies (`FuzzyOptimizer.OpenWorld.Runtime`, `FuzzyOptimizer.OpenWorld.Editor`). If you do not need it, delete `Runtime/OpenWorld` and `Editor/OpenWorld`; the rest of the package does not depend on it.

```mermaid
flowchart LR
    A["L0: your objects"] -->|"cell proxy (50 m)"| B["L1: HLOD cells"]
    B -->|"group proxy (300 m / HLOD Volume)"| C["L2: groups"]
    C -->|"optional"| D["L3: impostor"]
    B -.->|"export"| F["Far layer scene"]
    C -.->|"export"| F
```

---

## 1. Before You Start

### Floating Origin / Moving World

If your world is moved at runtime (World Streamer's World Mover, a custom floating origin), open **Dashboard › Settings › Large worlds** and turn on **World shift mode**. Then:

- Generated proxies, combined meshes and impostors are **not** marked *Batching Static*. Static batching bakes the world position into the mesh, so a moved world would render in the wrong place.
- The `rendering.missing-static` rule (and with it the One-Click *Mark static scenery* step) is turned off, because marking scenery static would add the *Batching Static* flag.
- The One-Click occlusion bake step is skipped; GPU occlusion culling is recommended instead.
- Scene Doctor warns about settings that break when the world shifts (see [rules](#related-scene-doctor-rules)).
- Every runtime distance is measured from the moved transforms, so nothing needs to know about the shift.

:::tip[Automatic Detection]
FuzzyOptimizer detects moving worlds on its own. When the open scenes contain a known world mover (World Streamer's `WorldMover`/`WorldShifter`, `FuzzyOriginWatcher`, or objects named like *FloatingOrigin* / *OriginShift*), the tools behave as if World shift mode were on, and the **Floating Origin Detected** rule offers to turn the setting on for good. The setting matters when the mover lives in a different scene than the one you are optimizing.
:::

When only your **streamer moves loaded tiles** into place (World Streamer does this after an origin shift), turn on **Moving world** on the Open World page (or `movingWorld` in the batch JSON) so no proxy is made *Batching Static*.

**Reporting shifts.** The Open World runtime does not need to know about shifts, but your own code can use `FuzzyOrigin`:

| API | Purpose |
| :--- | :--- |
| `FuzzyOrigin.NotifyShift(Vector3 offset)` | Call from your world mover after it moved the world. |
| `FuzzyOrigin.Shifted` | `event Action<Vector3>` raised for every shift. |
| `FuzzyOrigin.TotalOffset` / `ShiftCount` | Sum and number of shifts so far. |

Or add **Floating Origin Watcher** (`Add Component > FuzzyOptimizer > Floating Origin Watcher`) to any object. Point *World Reference* at a transform that moves with the world (or *Camera Reference* at the camera the floating origin recenters); a jump larger than *Minimum Jump* (default `100 m`) in one frame is reported as a shift, without changing your mover's code.

:::caution[Custom Streamers]
A custom streamer must move a scene that finishes loading after a shift by `FuzzyOrigin.TotalOffset` in `SceneManager.sceneLoaded`, not in the load operation's `completed` callback (that can run a frame later, after another shift). The demo's `DemoTileStreamer` shows how. Load one scene at a time with `Application.backgroundLoadingPriority = ThreadPriority.BelowNormal`: several `LoadSceneAsync` calls in the same frame stall the main thread while their objects are integrated.
:::

### Excluding Objects (GPU Instancer, Networked Objects …)

**Dashboard › Settings › Exclusions** keeps objects owned by other systems away from every tool and every Scene Doctor fix:

| Field | Default | Matches |
| :--- | :--- | :--- |
| **Component name prefixes** | `GPUInstancer`, `GPUI`, `NetworkObject`, `NetworkIdentity` | Type name or full name of any component on the object or its parents. |
| **Tags** | — | Comma separated tag names. |
| **Layers** | — | Layer mask. |
| **Prefab paths** | — | Asset path prefixes, e.g. `Assets/ThirdParty/Vegetation`. Instances of prefabs/models under them are excluded. |

Add the **Exclude From Optimization** component (`FuzzyExclude`) to exclude a whole hierarchy. Excluded objects are never combined, put into an HLOD, given LODs, shadow proxies or impostors, and no audit issues are raised for them.

---

## 2. HLOD Over Existing LODGroups

**Dashboard › Mesh Combiner › HLOD** includes objects that already have LODGroups (artist LODs, Magic LOD, generated LODs):

| *Existing LODGroups* option | Effect |
| :--- | :--- |
| **Use lowest LOD** *(default)* | The lowest LOD of each group goes into the cell proxy. |
| **Specific LOD** | Use LOD *n* (*LOD level for the proxy*) instead. |
| **Leave alone** | 1.x behaviour: objects with LODGroups are skipped. |

Unity cannot nest LODGroups, so FuzzyOptimizer changes the culling height of each source LODGroup so that it disappears exactly where its cell switches to the proxy:

$$h_{src} = h_{proxy} \times \frac{size_{src}}{size_{cell}}$$

The original heights are stored on the `HLODRoot` and restored by **Remove HLOD**.

Two filters keep proxies small:

- **LODGroups that already cull earlier stay untouched.** When a group's own culling height is reached before its cell switches (typical for small props), its settings are left as authored and it is left out of the proxy.
- **Leave objects out of proxies below screen height** *(default `0.002`, about 2 pixels at 1080p)*. Objects smaller than this at the switch distance are not merged into the proxy. Raise it for fewer proxy triangles; `0` keeps everything.

In the Open World Port demo these two filters cut L1 proxy triangles from 183k to 41k and drawn triangles by 20–67 % per view, with no visible difference.

### Cross-Fade

All generated LODGroups use **cross-fade**. In URP, enable *LOD Cross Fade* on the URP Asset; the rule `rendering.lod-crossfade-disabled` checks this and fixes it. The Built-in *Standard* shader does not dither, but the FuzzyOptimizer proxy and impostor shaders do in both pipelines.

### Proxy Materials

| *Proxy materials* | Result |
| :--- | :--- |
| **Bake (1 draw call)** *(default for HLOD)* | The proxy is unwrapped and albedo, alpha and metallic/smoothness are rendered into one texture at *Texels per meter* (default `6`, max `2048 px`). One material (`FuzzyOptimizer/Proxy`), one draw call per cell. |
| **Atlas** | Packs the source textures into a shared atlas (URP Lit / Standard materials only). |
| **Keep materials** | One submesh per source material. |

Custom shaders: the baker reads the usual property names (`_BaseMap`, `_MainTex`, `_BaseColor`, `_Color`, `_Cutoff`, `_Metallic`, `_Smoothness` / `_Glossiness`); anything else falls back to the main texture and color.

---

## 3. Multi-Level HLOD and the Runtime Controller

**Dashboard › OPEN WORLD › Open World HLOD** builds a hierarchy of proxies for each open scene:

| Level | What | Built from |
| :--- | :--- | :--- |
| **L0** | Your objects | — |
| **L1** | One proxy per cell (default `50 m`) | L0 |
| **L2** | One proxy per **HLOD Volume** or grid square (default `300 m`) | The L1 proxies |
| **L3** | Optional impostor of each L2 proxy | The L2 proxy |

Place **HLOD Volume** boxes (`Add Component > FuzzyOptimizer > Open World > HLOD Volume`) around towns or ports to choose the L2 groups yourself; everything outside a volume is grouped by the L2 grid.

### Page Options

| Option | Default | Description |
| :--- | :--- | :--- |
| **Cell size (m)** | `50` | Size of an L1 cell. |
| **Cell proxy triangles** | `0.15` | Fraction of the source triangles kept in the L1 proxy. |
| **Switch to proxy below screen height** | `0.25` | Screen height at which a cell switches from detail to proxy. |
| **Cull cells below screen height** | `0.01` | Below this, the L1 cell is culled (or L2 takes over). |
| **Leave objects out of proxies below screen height** | `0.002` | See [above](#2-hlod-over-existing-lodgroups). |
| **Proxy materials** | Bake | *Bake (1 draw call)* or *Keep materials*. |
| **Existing LODGroups** | Use lowest LOD | *Use lowest LOD* or *Leave alone*. |
| **Hidden detail** | Disable renderers | What the controller does with detail behind a showing proxy (see below). |
| **Build level 2 (groups of cells)** | On | Builds L2 proxies. |
| **Level 2 grid size (m) outside HLOD Volumes** | `300` | Grid used where there is no HLOD Volume. |
| **Level 2 triangles (of the cell proxies)** | `0.3` | Fraction of the L1 proxy triangles kept in L2. |
| **Level 3: impostor of each level-2 proxy** | Off | Adds an octahedral impostor as the last level. |
| **Incremental (keep unchanged cells)** | On | Only changed cells and groups are rebuilt. |
| **Moving world** | Off | No proxy is marked *Batching Static* (floating origin, or the streamer moves loaded tiles). |

Buttons: **Build for Selection**, **Build for Open Scenes**, **Remove Level 2 and Nodes** (keeps the L1 HLOD) and **Remove Open World HLOD** (restores everything, including LODGroup heights).

### HLOD Controller

Add one **HLOD Controller** to the gameplay camera (the page's **Add HLOD Controller to Main Camera** button does this). It:

- **Turns off the detail (L0) of cells whose proxy is already showing.** This removes their CPU culling cost, not only GPU cost. *Hidden detail* chooses between *Disable renderers* (safe for everything) and *Deactivate plain objects* (only meshes without scripts, colliders or children; gameplay objects are never deactivated).
- **Re-enables detail time-sliced** before the LODGroup switches back, with a hysteresis band so nothing pops. When the camera jumps (teleport, origin shift) it does a full pass in one frame.
- **Cross-fades between L1 and L2** with the `_FuzzyFade` dither.
- **Evaluates a fixed number of nodes per frame**, round-robin, with no GC allocations.

Renderers your game disabled itself stay disabled.

| Inspector field | Default | Description |
| :--- | :--- | :--- |
| **Target Camera** | Empty: the camera on this object, else `Camera.main` | Camera that decides distances. |
| **Hysteresis** | `0.15` | Safety band around the switch height: detail turns off below $H(1-2h)$ and on again above $H(1-h)$. |
| **Nodes Per Frame** | `512` | Nodes evaluated per frame (round robin). |
| **Renderers Per Frame** | `256` | Renderers or objects switched per frame, except urgent activations. |
| **Fade Duration** | `0.5 s` | Cross-fade time between L2+ proxies and the cells they replace. |
| **Jump Distance** | `50 m` | A camera move larger than this in one frame re-evaluates every node at once. |

The **Runtime** card on the page shows the number of nodes, whether a controller exists and how much detail is currently off (in Play Mode).

### Incremental Rebuilds

With *Incremental* on, each cell stores a hash of its sources (meshes, materials, transforms, layers, LOD settings and build options). Building again only rebuilds changed cells and L2 groups; removed cells restore their LODGroups and delete their assets. Generated files use deterministic names in a folder per scene: `Assets/FuzzyOptimizer_Generated/<Scene>/HLOD/`.

---

## 4. Far Layer for Scene Streamers (World Streamer 2 and Others)

A streamed world unloads distant tile scenes, and with them their HLOD proxies. The **far layer** keeps a cheap copy of the proxies loaded far beyond the detail range.

1. Build the Open World HLOD in every tile scene (see [Batch builds](#5-batch-and-command-line-builds)).
2. **Export Far Layer for Open Scenes** writes `<Scene>_FuzzyFar.unity` next to each tile scene. It holds only copies of the L2/L1 proxies (no references into the detail scene) and an **HLOD Far Node** per piece.
3. In your streamer, add the far scenes as a separate layer with a **large loading range**. In World Streamer 2: a second streamer layer with a big range and *no* unloading near the player.

At runtime each detail scene's HLOD root registers its region (**HLOD Region**). While a region is loaded, its far stand-ins fade out (after the detail has rendered once); the moment the region unloads they are shown again in the same frame, so there is no hole and no double drawing. No streamer-specific code is needed: only Unity's scene life cycle is used.

```mermaid
sequenceDiagram
    participant S as Streamer
    participant D as Tile scene (detail + HLOD)
    participant F as Far layer scene
    S->>F: load (large range)
    S->>D: load (near range)
    D->>F: region registered → far pieces fade out
    S->>D: unload
    D->>F: region unregistered → far pieces visible (same frame)
```

---

## 5. Batch and Command Line Builds

**Batch build** on the Open World page processes a list of scenes or folders one by one: open, build, (optionally) export the far layer, save, and restore your scene setup. Enter paths separated by `;` or click **Use Project Selection**. **Save Config as JSON…** writes the current page settings as an `hlod.json` file for the command line.

```bash
Unity.exe -batchmode -quit -projectPath <project> \
  -executeMethod FuzzyLogicLabs.FuzzyOptimizer.OpenWorld.Editor.OpenWorldCLI.BuildHLOD \
  -fuzzyScenes "Assets/World/Tiles;Assets/World/Port.unity" \
  [-fuzzyHlodConfig hlod.json] [-fuzzyExportFar] [-fuzzyFull]
```

| Argument | Description |
| :--- | :--- |
| `-fuzzyScenes` | Scenes or folders, separated by `;`. Folders are searched recursively. Generated `_FuzzyFar` scenes are skipped. |
| `-fuzzyHlodConfig` | JSON written by *Save Config as JSON…*. Without it, the defaults are used. |
| `-fuzzyExportFar` | Also export the far layer of every scene. |
| `-fuzzyFull` | Rebuild everything (disables incremental mode). |

Exit codes: `0` success, `1` a scene failed, `2` bad arguments or no scenes.

From code:

```csharp
using FuzzyLogicLabs.FuzzyOptimizer.OpenWorld.Editor;
using UnityEngine;

var scenes = BatchHLODProcessor.ResolveScenes(new[] { "Assets/World/Tiles" });
var config = new HLODBatchConfig { cellSize = 60f, exportFarLayer = true, level2Impostor = true };
var result = BatchHLODProcessor.BuildForScenes(scenes, config);
Debug.Log($"{result.CellsBuilt} cells built, {result.CellsKept} unchanged");
```

---

## 6. Octahedral Impostors, Shadow Proxies and GPU Occlusion

These base-package tools are especially useful in large worlds; they are described in [Optimization Tools](/docs/fuzzyoptimizer/tools/):

- [Octahedral impostors](/docs/fuzzyoptimizer/tools/#9-octahedral-impostors) for distant trees, rocks and buildings.
- [Shadow proxies](/docs/fuzzyoptimizer/tools/#10-shadow-proxies) for heavy shadow casters.
- [GPU Resident Drawer & GPU occlusion](/docs/fuzzyoptimizer/tools/#11-gpu-resident-drawer--gpu-occlusion-unity-6-urp): occlusion culling without a bake, which also works with streamed scenes and a floating origin. Objects drawn by GPU Instancer are not occlusion culled by Unity.

---

## Related Scene Doctor Rules

| Stable ID | Checks |
| :--- | :--- |
| `rendering.moving-world-detected` | A world mover is in the scene but World shift mode is off. |
| `rendering.static-batching-moving-world` | Static batching is on while the world shifts. |
| `culling.baked-occlusion-moving-world` | Baked occlusion data in a world that shifts. |
| `culling.gpu-occlusion` | GPU Resident Drawer / GPU occlusion setup (Unity 6, URP). |
| `rendering.lod-crossfade-disabled` | LODGroups cross-fade but URP's *LOD Cross Fade* is off. |
| `lighting.proxy-lightmap-mismatch` | Proxies replace lightmapped objects but there are no light probes. |
| `shadows.heavy-caster` | High-poly shadow casters that would benefit from a shadow proxy. |

Full details: [Rule Reference](/docs/fuzzyoptimizer/rule-reference/).

---

## 7. Demo: Open World Port

**`Window > Fuzzy Logic Labs > FuzzyOptimizer > Demo > Create Open World Port Demo`** generates a streamed 3×3 port (about 18,000 renderers and 5,000 LODGroups) in tile scenes, plus a main scene (`Port_Main`) with:

- a free-fly camera,
- an origin shifter (`FuzzyOriginDemoShifter`) that moves the world every 300 m,
- a small additive tile streamer (`DemoTileStreamer`) that loads one tile at a time,
- optionally the Open World HLOD and the far layer.

Open `Port_Main` and press Play. The scenes are written under `Assets/FuzzyOptimizer_Demo/OpenWorldPort/`; add them to the Build Settings to try it in a player build.

:::note[Editor vs. Player]
In the editor, an open Hierarchy window and the Game view repaint add short spikes when a tile scene activates. These do not exist in a player build: measure streaming hitches in a build.
:::

---

## Limitations

- **Proxies never crack.** UV and normal seams stay closed, and a seam vertex only moves along its seam together with its twin. Hard-edged meshes simplify too (a cylinder from 80 to 20 triangles), but corners where three or more faces meet stay, so a plain box keeps its 12 triangles.
- **Proxy baking reads standard material properties.** Exotic shaders (triplanar, vertex-color blends) bake as their main texture and color.
- **Skinned meshes, terrains and particle systems** are not part of HLOD proxies.
- **`_FuzzyFade` cross-fade** between HLOD levels needs the FuzzyOptimizer proxy/impostor shaders; with *Keep materials* the switch happens at the midpoint of the fade instead.
- **GPU occlusion** needs Unity 6 and URP. On 2022.3 or Built-in, use the HLOD Controller and distance culling instead of baked occlusion in moving worlds.
