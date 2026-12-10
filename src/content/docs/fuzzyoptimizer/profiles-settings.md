---
title: "09. Profiles & Settings"
description: "Hardware performance budget profiles, custom profile ScriptableObjects, and team project configuration."
slug: docs/fuzzyoptimizer/profiles-settings
---

[← Previous: Reports, CI & Build Check](/docs/fuzzyoptimizer/reports-ci/) | [Next: Writing Custom Rules →](/docs/fuzzyoptimizer/custom-rules/)

---

## Built-in Platform Profiles

FuzzyOptimizer ships with four tuned platform profiles. Selecting a profile calibrates the health score penalties, platform budget bars, and rule thresholds across the entire toolkit:

| Performance Budget Metric | Mobile (ARM / Mali) | Standalone VR (Quest / Pico) | Desktop Mid (Default) | Desktop High (PC / Console) |
| :--- | :---: | :---: | :---: | :---: |
| **Max Batches / Draw Calls** | `100` | `120` | `350` | `800` |
| **Max Visible Triangles** | `150,000` | `250,000` | `800,000` | `2,000,000` |
| **Max Visible Vertices** | `150,000` | `250,000` | `800,000` | `2,000,000` |
| **Max Active Materials** | `30` | `40` | `80` | `150` |
| **Max Texture Memory (VRAM)** | `256 MB` | `350 MB` | `1,024 MB` | `2,048 MB` |
| **Max Texture Resolution** | `1024 px` | `2048 px` | `2048 px` | `4096 px` |
| **Min Shadow Caster Size** | `0.6 m` | `0.5 m` | `0.35 m` | `0.2 m` |
| **Max MeshCollider Triangles** | `200` | `250` | `600` | `1,500` |
| **Default LOD1 / LOD2 Ratios** | `50% / 25%` | `50% / 25%` | `50% / 25%` | `50% / 25%` |

### Profile Targets
- **Mobile:** Designed for thermal-constrained mobile devices (phones, low-power tablets).
- **Standalone VR:** Optimized for fixed refresh rate head-mounted displays (72 Hz, 90 Hz, 120 Hz) where late-latching and framerate stability are critical.
- **Desktop Mid:** Calibrated for mainstream PC gaming configurations and current mid-tier laptops.
- **Desktop High:** Scaled for modern high-end PCs and current-generation gaming consoles.

---

## Custom Profile ScriptableObjects

If your project targets specialized hardware (e.g. handheld consoles like Steam Deck or Switch, integrated GPUs, or specific VR headsets), you can create tailored budgets:

1. **Create the Asset:** Right-click in the Project window and select:
   ```text
   Assets > Create > FuzzyOptimizer > Optimization Profile
   ```
2. **Configure Budgets:** Inspect the created asset. Set your custom batch, triangle, VRAM, and collider limits.
3. **Select Rule Threshold Base:** Set the **Target Platform** property on the asset to determine which platform's rule heuristics apply (for example, set to *Mobile* for a handheld gaming device).
4. **Assign in Dashboard Settings:** Open the FuzzyOptimizer **Settings** tab and assign your asset to the **Custom profile asset** field.
5. **Activate:** Select **Custom** in the dashboard header dropdown or pass `-fuzzyProfile Custom` in CI.

### Programmatic Profile Access

```csharp
using FuzzyLogicLabs.FuzzyOptimizer.Editor.Core;
using FuzzyLogicLabs.FuzzyOptimizer.Runtime.Core;

// 1. Create a transient default profile
var mobileProfile = OptimizerProfile.CreateDefaultProfile(OptimizerTargetPlatform.Mobile);

// 2. Load the project's assigned custom profile
var customProfile = OptimizerProfiles.Create(OptimizerTargetPlatform.Custom);

// 3. Load a specific profile asset directly from disk
var handheldProfile = OptimizerProfiles.LoadFromPath("Assets/Settings/HandheldProfile.asset");
```

---

## Project Settings & Version Control

FuzzyOptimizer stores project-level configuration inside a clean JSON file:
```text
ProjectSettings/FuzzyOptimizerSettings.json
```

:::important[Commit This File]
Always commit `ProjectSettings/FuzzyOptimizerSettings.json` to your version control repository (Git, Perforce, Plastic SCM). This ensures ignored false positives, disabled rules, and CI build check thresholds remain synchronized across all team members and build agents.
:::

| Setting | Configuration Location | Default |
| :--- | :--- | :--- |
| **Custom Profile Asset** | Settings > Target Platform | None |
| **Ignored False Positives** | Scene Doctor (Right-click issue); Clear all in Settings | None |
| **Disabled Rules Registry** | Settings > Scene Doctor Rules (Search & toggle) | All 56 rules enabled |
| **World Shift Mode** | Settings > Large worlds | Off (moving worlds are also detected automatically) |
| **Exclusions** | Settings > Exclusions | `GPUInstancer`, `GPUI`, `NetworkObject`, `NetworkIdentity` |
| **Hierarchy Issue Badges** | Settings > Editor Integration | Enabled |
| **Build Check Gate** | Settings > Build Check (Enabled, profile, min score, critical flag) | Disabled |

---

## Large Worlds & Exclusions

### World Shift Mode

**Settings › Large worlds › World shift mode (floating origin)**. Turn it on when your project moves the whole world at runtime (floating origin, World Streamer's World Mover). Then:

- generated proxies, combined meshes and impostors are never marked *Batching Static*;
- the *Mark static* rule and the One-Click occlusion bake are skipped;
- Scene Doctor warns about static batching and baked occlusion data, which do not follow a world shift.

Known world movers in the open scenes are **detected automatically** and handled the same way. The **Floating Origin Detected** rule then offers to turn the setting on, which matters when the mover lives in another scene than the one you optimize. See [Open World: Floating Origin](/docs/fuzzyoptimizer/open-world/#floating-origin--moving-world).

### Exclusions

**Settings › Exclusions** keeps objects that belong to other systems away from every FuzzyOptimizer tool and fix (combining, HLOD, LODs, impostors, shadow proxies, Scene Doctor issues):

| Field | Default | Matches |
| :--- | :--- | :--- |
| **Component name prefixes** | `GPUInstancer`, `GPUI`, `NetworkObject`, `NetworkIdentity` | Type name or full name of a component on the object or its parents. |
| **Tags** | — | Comma separated tag names. |
| **Layers** | — | Layer mask. |
| **Prefab paths** | — | Asset path prefixes, e.g. `Assets/ThirdParty/Vegetation`. Instances of prefabs/models under them are excluded. |

To exclude a single hierarchy, add **Exclude From Optimization** (`Add Component > FuzzyOptimizer > Exclude From Optimization`) to its root.

Both settings are stored in `ProjectSettings/FuzzyOptimizerSettings.json` and shared with your team.

---

## Storage Architecture & File Placement

| File Path / Directory | Content Type | Commit to Git? |
| :--- | :--- | :---: |
| `Assets/FuzzyOptimizer_Generated/Atlases/` | Packed texture atlases and materials | **Yes** (if used by scene) |
| `Assets/FuzzyOptimizer_Generated/<Scene>/Combined/` | Merged static meshes and prefab assets | **Yes** (if used by scene) |
| `Assets/FuzzyOptimizer_Generated/<Scene>/HLOD/` | HLOD proxy meshes, baked proxy textures and materials | **Yes** (if used by scene) |
| `Assets/FuzzyOptimizer_Generated/Impostors/` | Octahedral impostor assets, atlases and materials | **Yes** (if used by scene) |
| `Assets/FuzzyOptimizer_Generated/ShadowProxies/` | Simplified shadow-only meshes | **Yes** (if used by scene) |
| `Assets/FuzzyOptimizer_Generated/LODs/` | Burst-generated LOD1 and LOD2 meshes | **Yes** (if used by scene) |
| `Assets/FuzzyOptimizer_Generated/Decimated/` | Decimated mesh geometry | **Yes** (if used by scene) |
| `Assets/FuzzyOptimizer_Generated/Repaired/` | Welded / repaired mesh copies | **Yes** (if used by scene) |
| `Assets/FuzzyOptimizer_Generated/Colliders/` | Low-poly collision proxy meshes | **Yes** (if used by scene) |
| `Assets/FuzzyOptimizer_Generated/<Scene>/Billboards/` | Legacy 1.x billboards and 8-way atlases | **Yes** (if used by scene) |
| `<Tile Scene>_FuzzyFar.unity` (next to each tile scene) | Open World far layer scenes | **Yes** (if streamed) |
| `ProjectSettings/FuzzyOptimizerSettings.json` | Ignores, rule states, build quality gate | **YES (Required)** |
| `FuzzyOptimizerReports/` | Exported JSON and HTML audit reports | **No** (Add to `.gitignore`) |
| `Library/FuzzyOptimizer/Sessions/` | Revert journals, asset backups, scene snapshots | **No** (Local editor cache) |
| `Library/FuzzyOptimizer/Benchmarks/` | Play Mode benchmark timing data | **No** (Local editor cache) |
| `Library/FuzzyOptimizer/Captures/` | Viewport before/after capture imagery | **No** (Local editor cache) |

