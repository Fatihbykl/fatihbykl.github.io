---
title: "FuzzyOptimizer — Comprehensive Documentation"
description: "Automated scene auditing, performance profiling, and 1-click optimization toolkit for Unity."
slug: docs/fuzzyoptimizer
---

> **Automated Scene Auditing, Performance Profiling & 1-Click Optimization Toolkit for Unity**  
> *Version:* `2.0.0` | *Developer:* **Fuzzy Logic Labs** | *Platform:* Unity 2022.3 – 6.6  
> *Render Pipelines:* Universal Render Pipeline (URP 17+ recommended) & Built-in Render Pipeline  
> *Support & Inquiries:* [devbayk@gmail.com](mailto:devbayk@gmail.com) | [Discord Community](https://discord.gg/CGpunqn49e)

---

## Welcome to FuzzyOptimizer

**FuzzyOptimizer** by **Fuzzy Logic Labs** is a comprehensive editor toolkit and runtime suite engineered to find and fix performance bottlenecks in Unity scenes. It audits open scenes against customizable platform performance budgets, executes non-destructive and revertible automated fixes, and provides powerful sub-systems for mesh combining, synchronized PBR texture atlasing, HLOD generation, Burst-compiled mesh decimation, LOD generation, collider optimization, octahedral impostors, shadow proxies, and runtime pooling.

:::tip[New in 2.0: Open World]
Version 2.0 adds an **Open World module** for large and streamed worlds: multi-level HLOD over existing LODGroups, a runtime HLOD Controller, a far layer for scene streamers such as World Streamer 2, floating origin safety, exclusions for GPU Instancer and networked objects, and batch/command line builds. See [Open World & Large Worlds](/docs/fuzzyoptimizer/open-world/) and the [Release Notes](/docs/fuzzyoptimizer/release-notes/).
:::

```mermaid
flowchart LR
    A["1. Scene Scan (F5)"] --> B["2. Scene Doctor (56 Rules)"]
    B --> C["3. 1-Click Optimize"]
    C --> D["4. Benchmark & Measure FPS"]
    D --> E["5. Keep or Revert Session"]
```

---

## Documentation Table of Contents

Navigate through the 14 comprehensive chapters covering every system, editor tool, and runtime component:

| Chapter | Topic | Description |
| :--- | :--- | :--- |
| **[01. Getting Started](/docs/fuzzyoptimizer/getting-started/)** | Installation & First Steps | System requirements, package layout, running your first scene audit, and first optimization workflow. |
| **[02. Dashboard & Editor UI](/docs/fuzzyoptimizer/dashboard/)** | Core Interface | Window menus, header controls, overview stats, Scene View Heatmap, Hierarchy issue badges, and asset cleanup. |
| **[03. Scene Doctor](/docs/fuzzyoptimizer/scene-doctor/)** | Diagnostic Engine | Health score calculation (0–100), severity levels, fix safety ratings (Safe vs. Moderate), false positive ignores, and session revert. |
| **[04. Rule Reference](/docs/fuzzyoptimizer/rule-reference/)** | 56 Audit Rules Catalog | Complete catalog of all 56 rules across 17 categories with stable IDs, conditions, and automated repair actions. |
| **[05. One-Click Optimize](/docs/fuzzyoptimizer/one-click-optimize/)** | Automated Pipelines | Safe, Balanced, and Aggressive presets, 15 sequential pipeline steps, and Play Mode FPS before/after benchmarking. |
| **[06. Optimization Tools](/docs/fuzzyoptimizer/tools/)** | Editor Tool Suite | Smart Mesh Combiner, Texture Atlas, HLOD with proxy baking, seam-aware Burst QEM Decimator, Auto LOD, Collider Optimizer, Octahedral Impostors, Shadow Proxies, and GPU occlusion setup. |
| **[07. Runtime Components](/docs/fuzzyoptimizer/runtime-components/)** | Player-Ready Systems | `ZeroAllocPoolManager`, `GlobalVFXBudgetLimiter`, `LayerDistanceCuller`, impostors, shadow proxies, floating origin helpers, exclusions, and benchmark markers. |
| **[08. Reports, CI & Build Check](/docs/fuzzyoptimizer/reports-ci/)** | Automation & Quality Gates | Exporting self-contained HTML/JSON reports, headless `-executeMethod` CLI for GitHub Actions, Player Build Quality Gates, and the automation API. |
| **[09. Profiles & Settings](/docs/fuzzyoptimizer/profiles-settings/)** | Platform Profiles & Config | Platform budget presets (Mobile, VR, Desktop), custom `OptimizerProfile` assets, World shift mode, exclusions, and team version control configuration. |
| **[10. Writing Custom Rules](/docs/fuzzyoptimizer/custom-rules/)** | Extensibility Guide | Extending Scene Doctor with `IAuditRule`, `AuditRule` base class, `AuditContext`, `FixHelpers`, automatic `TypeCache` registration, and custom dashboard pages. |
| **[11. Showcase Scene: Fuzzy Harbor](/docs/fuzzyoptimizer/showcase-scene/)** | Demo Environment | Detailed walkthrough of the golden hour coastal demo scene, district stress tests, and Play Mode cinematic flight controls. |
| **[12. FAQ & Troubleshooting](/docs/fuzzyoptimizer/faq/)** | Practical Solutions | Frequently asked questions, stats discrepancies, script compatibility, material atlasing caveats, and troubleshooting steps. |
| **[13. Open World & Large Worlds](/docs/fuzzyoptimizer/open-world/)** | Open World Module | Multi-level HLOD, HLOD Controller, far layer for scene streamers (World Streamer 2), floating origin, exclusions, batch/CLI builds, and the Open World Port demo. |
| **[14. Release Notes](/docs/fuzzyoptimizer/release-notes/)** | Version History | What's new in 2.0 and how to upgrade from 1.x. |

---

## At a Glance

| Property | Details |
| :--- | :--- |
| **Open Dashboard** | `Window > Fuzzy Logic Labs > FuzzyOptimizer > Dashboard` |
| **One-Click Shortcut** | `Window > Fuzzy Logic Labs > FuzzyOptimizer > One-Click Optimize…` |
| **Render Pipelines** | Universal Render Pipeline (URP 14 – 17+) and Built-in Render Pipeline |
| **Target Unity Version** | Unity 2022.3 – 6.6 |
| **Editor Namespaces** | `FuzzyLogicLabs.FuzzyOptimizer.Editor.*` (Assembly: `FuzzyOptimizer.Editor`) |
| **Open World Namespaces** | `FuzzyLogicLabs.FuzzyOptimizer.OpenWorld.*` (Assemblies: `FuzzyOptimizer.OpenWorld.Runtime`, `FuzzyOptimizer.OpenWorld.Editor`) |
| **Runtime Namespaces** | `FuzzyLogicLabs.FuzzyOptimizer.Runtime.*` (Assembly: `FuzzyOptimizer.Runtime`) |
| **Generated Assets Directory** | `Assets/FuzzyOptimizer_Generated/` (per scene: `<Scene>/HLOD`, `<Scene>/Combined`, `<Scene>/Billboards`; shared: `Impostors`, `ShadowProxies`, `LODs`, `Colliders`, `Atlases`) |
| **Project Settings File** | `ProjectSettings/FuzzyOptimizerSettings.json` (Commit to version control to share team rules & ignores) |
| **Revert & Session History** | `Library/FuzzyOptimizer/Sessions/` (Local session journal and scene backups) |

---

## Quick Navigation

Ready to start optimizing your project? Jump straight into [01. Getting Started](/docs/fuzzyoptimizer/getting-started/) to run your first platform audit in under 60 seconds.

