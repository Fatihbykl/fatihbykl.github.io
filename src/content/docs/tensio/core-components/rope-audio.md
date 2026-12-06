---
title: Rope Audio
description: Procedural physics-driven audio system reacting to rope tension, velocity, wind turbulence, and collision impacts.
slug: docs/tensio/core-components/rope-audio
---

The `RopeAudio` component synthesizes and modulates dynamic sound effects in real time, directly driven by XPBD physics simulation metrics such as stress strain, average particle velocity, and collision impulses.

---

## Setup & Usage

Attach `RopeAudio` to any GameObject hosting a `RopeController`. The component requires a configured `RopeAudioProfile` asset to define audio clips and reaction curves.

---

## Component Parameters

| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **Profile** | `RopeAudioProfile` | — | ScriptableObject asset containing sound clips and tuning thresholds. |
| **Lerp Speed** | `float` | `5.0` | Smoothing rate at which audio volume and pitch adapt to instantaneous physics spikes. |
| **Impact Pool Size** | `int` | `4` | Audio sources reused for overlapping impact sounds. |

---

## Rope Audio Profile

To create an audio profile asset:
1. In the Unity Project window, right-click and choose **Create** > **Tensio** > **Audio Profile**.
2. Configure clips according to material properties (e.g. heavy metallic chain clinks vs. creaking hemp fibers):

| Section | Property | Default | Description |
| :--- | :--- | :--- | :--- |
| Global | **Mixer Group** | — | Audio Mixer Group the sources play through. |
| Tension | **Tension Loop** | — | Loop played while the rope is stretched (creaking). |
| | **Max Tension Volume** / **Pitch** | `0.5` / `1.5` | Volume and pitch at full stress. |
| | **Stress Threshold** | `1.05` | Stress ratio at which the creak starts. |
| | **Max Stress Ratio** | `1.5` | Stress ratio of full volume and pitch. |
| Aerodynamics | **Wind Loop** | — | Loop played when the rope whips through the air. |
| | **Max Wind Volume** | `1.0` | Volume at full speed. |
| | **Max Wind Velocity** | `10` | Average particle speed (m/s) of full volume. |
| Impacts | **Impact Clips** | — | Clips picked at random when the rope hits something. |
| | **Impact Volume** | `0.8` | Volume of impacts. |
| | **Min / Max Impact Velocity** | `1` / `10` | Impact speeds mapped to silent / full volume. |
| | **Impact Cooldown** | `0.15` | Minimum time between two impact sounds (s). |
| Breaking | **Snap Sound** / **Snap Volume** | — / `1.0` | One-shot played when the rope snaps. |
| 3D | **Rolloff Mode**, **Min / Max Distance** | `Logarithmic`, `1` / `20` | 3D spatial settings of the sources. |

---

## Physics Coupling Behavior

* **Tension Creak:** Volume and pitch rise continuously as `CurrentStressRatio` approaches the snapping threshold.
* **Aerodynamic Whoosh:** Modulates volume proportionally to the root-mean-square velocity of all simulated particles.
* **Surface Impacts:** Plays when `RopeController.OnCollisionImpulse` reports a hit faster than **Min Impact Velocity**.
* **Snap:** Plays when the rope is cut or snaps (`OnRopeCut`).
