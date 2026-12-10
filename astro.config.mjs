import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwind from '@astrojs/tailwind';
import mermaid from 'astro-mermaid';

export default defineConfig({
  site: 'https://fatihbykl.github.io',
  integrations: [
    mermaid({
      autoTheme: true,
    }),
    starlight({
      title: 'Fuzzy Logic Labs — Docs',
      social: {
        github: 'https://github.com/fatihbykl',
      },
      components: {
        Sidebar: './src/components/StarlightSidebar.astro',
        Pagination: './src/components/StarlightPagination.astro',
      },
      sidebar: [
        {
          label: '← Back to Publisher',
          link: '/publisher',
        },
        {
          label: 'Tensio: Advanced Rope Physics',
          items: [
            {
              label: 'Welcome & Overview',
              link: '/docs/tensio/',
            },
            {
              label: 'Getting Started',
              items: [
                {
                  label: 'Installation & Dependencies',
                  link: '/docs/tensio/installation/',
                },
                {
                  label: 'Quick Start Guide',
                  link: '/docs/tensio/quick-start/',
                },
                {
                  label: 'Upgrading to 1.3',
                  link: '/docs/tensio/upgrading/',
                },
                {
                  label: 'Release Notes',
                  link: '/docs/tensio/release-notes/',
                },
              ],
            },
            {
              label: 'Core Components',
              items: [
                {
                  label: 'Rope Controller',
                  link: '/docs/tensio/core-components/rope-controller/',
                },
                {
                  label: 'Rope Renderer',
                  link: '/docs/tensio/core-components/rope-renderer/',
                },
                {
                  label: 'Rope Chain Renderer',
                  link: '/docs/tensio/core-components/rope-chain-renderer/',
                },
                {
                  label: 'Rope Links',
                  link: '/docs/tensio/core-components/rope-link/',
                },
                {
                  label: 'Interaction Tools (Winch & Cutter)',
                  link: '/docs/tensio/core-components/interaction-tools/',
                },
                {
                  label: 'Rope Audio',
                  link: '/docs/tensio/core-components/rope-audio/',
                },
              ],
            },
            {
              label: 'Editor Tools & Windows',
              items: [
                {
                  label: 'Bezier Point Window & Scene Toolbar',
                  link: '/docs/tensio/toolbars/bezier-point-window/',
                },
                {
                  label: 'Make Colliders Rope-Ready',
                  link: '/docs/tensio/toolbars/make-colliders-rope-ready/',
                },
              ],
            },
            {
              label: 'Advanced Systems',
              items: [
                {
                  label: 'Rendering Optimization & Batching',
                  link: '/docs/tensio/advanced/rendering-optimization/',
                },
                {
                  label: 'Collision Systems (World, Proxy, Inter-Rope)',
                  link: '/docs/tensio/advanced/collision-system/',
                },
                {
                  label: 'LOD System',
                  link: '/docs/tensio/advanced/lod-system/',
                },
                {
                  label: 'Long Ropes & Cables',
                  link: '/docs/tensio/advanced/long-ropes/',
                },
                {
                  label: 'Splines Integration',
                  link: '/docs/tensio/advanced/splines/',
                },
                {
                  label: 'Custom Constraints (IRopeConstraint)',
                  link: '/docs/tensio/advanced/custom-constraints/',
                },
                {
                  label: 'Case Study: Grappling Hook',
                  link: '/docs/tensio/advanced/grappling-hook/',
                },
              ],
            },
            {
              label: 'C# Scripting API Reference',
              link: '/docs/tensio/api-reference/',
            },
            {
              label: 'Frequently Asked Questions (FAQ)',
              link: '/docs/tensio/faq/',
            },
          ],
        },
        {
          label: 'FuzzyIDE: Integrated Code & Terminal Environment',
          items: [
            {
              label: 'Overview & Getting Started',
              link: '/docs/fuzzyide/',
            },
            {
              label: 'Code Editor',
              items: [
                {
                  label: 'Toolbar & Core Navigation',
                  link: '/docs/fuzzyide/guide/toolbar/',
                },
                {
                  label: 'Editor Windows & Layout Docking',
                  link: '/docs/fuzzyide/guide/windows/',
                },
                {
                  label: 'Navigation & Search',
                  link: '/docs/fuzzyide/guide/navigation-search/',
                },
                {
                  label: 'Smart Code & Editing',
                  link: '/docs/fuzzyide/guide/smart-code/',
                },
                {
                  label: 'Unity Integration',
                  link: '/docs/fuzzyide/guide/unity-integration/',
                },
                {
                  label: 'Compilation & Domain Reload',
                  link: '/docs/fuzzyide/guide/compilation/',
                },
                {
                  label: 'Context Menu & Quick Actions',
                  link: '/docs/fuzzyide/guide/context-menu/',
                },
                {
                  label: 'Smart Drag & Drop',
                  link: '/docs/fuzzyide/guide/drag-drop/',
                },
                {
                  label: 'Live Watch Tracker',
                  link: '/docs/fuzzyide/guide/live-watch/',
                },
                {
                  label: 'AI Assistant & Co-Pilot',
                  link: '/docs/fuzzyide/guide/ai-assistant/',
                },
              ],
            },
            {
              label: 'Integrated Tools',
              items: [
                {
                  label: 'Git Integration',
                  link: '/docs/fuzzyide/guide/git/',
                },
                {
                  label: 'Fuzzy Notes',
                  link: '/docs/fuzzyide/guide/fuzzy-notes/',
                },
                {
                  label: 'Writing in Fuzzy Notes',
                  link: '/docs/fuzzyide/guide/notes-editor/',
                },
                {
                  label: 'Notes ⇄ Unity & Code',
                  link: '/docs/fuzzyide/guide/notes-unity/',
                },
                {
                  label: 'Native Terminal',
                  link: '/docs/fuzzyide/guide/terminal/',
                },
              ],
            },
            {
              label: 'Reference & Architecture',
              items: [
                {
                  label: 'IDE Preferences & Settings',
                  link: '/docs/fuzzyide/guide/settings/',
                },
                {
                  label: 'Keyboard Shortcuts',
                  link: '/docs/fuzzyide/guide/shortcuts/',
                },
                {
                  label: 'Core Classes & Architecture',
                  link: '/docs/fuzzyide/api/core-classes/',
                },
                {
                  label: 'LiveStateTracker API Reference',
                  link: '/docs/fuzzyide/api/live-state-tracker/',
                },
              ],
            },
          ],
        },
        {
          label: 'FuzzySave: Visual & Zero-Code Persistence',
          items: [
            {
              label: 'Overview & Quick Start',
              link: '/docs/fuzzysave/',
            },
            {
              label: 'Architecture & Core Pipeline',
              items: [
                {
                  label: '01. Architecture & Philosophy',
                  link: '/docs/fuzzysave/architecture-overview/',
                },
                {
                  label: '02. Async Pipeline & Zero-Hitch',
                  link: '/docs/fuzzysave/async-pipeline/',
                },
                {
                  label: '03. Storage, Security & Integrity',
                  link: '/docs/fuzzysave/storage-and-security/',
                },
              ],
            },
            {
              label: 'Visual Editor Suite',
              items: [
                {
                  label: '04. Visual Save Studio',
                  link: '/docs/fuzzysave/visual-save-studio/',
                },
                {
                  label: '05. Play Mode Live Debugger',
                  link: '/docs/fuzzysave/live-debugger/',
                },
              ],
            },
            {
              label: 'Core Systems & Persistence',
              items: [
                {
                  label: '06. Scene Tracking & Graveyard',
                  link: '/docs/fuzzysave/scene-tracking/',
                },
                {
                  label: '07. No-Code Runtime Components',
                  link: '/docs/fuzzysave/nocode-components/',
                },
                {
                  label: '08. Slot Metadata & Thumbnails',
                  link: '/docs/fuzzysave/slot-metadata/',
                },
                {
                  label: '09. Cloud Synchronization',
                  link: '/docs/fuzzysave/cloud-sync/',
                },
                {
                  label: '10. Schema Migrations & Versioning',
                  link: '/docs/fuzzysave/schema-migrations/',
                },
                {
                  label: '11. Attributes & Code-First',
                  link: '/docs/fuzzysave/attributes/',
                },
                {
                  label: 'DTOs & Zero-Allocation Structs',
                  link: '/docs/fuzzysave/dto-serialization/',
                },
              ],
            },
            {
              label: 'Samples & API Reference',
              items: [
                {
                  label: '12. Samples & Benchmark Suite',
                  link: '/docs/fuzzysave/tutorials/',
                },
                {
                  label: '13. C# Scripting API Reference',
                  link: '/docs/fuzzysave/api-reference/',
                },
              ],
            },
          ],
        },
        {
          label: 'FuzzyTypo: Centralized Text & Theme Management',
          items: [
            {
              label: 'Overview & Quick Start',
              link: '/docs/fuzzytypo/',
            },
            {
              label: 'Getting Started & Architecture',
              items: [
                {
                  label: '01. Introduction & Setup',
                  link: '/docs/fuzzytypo/introduction-and-setup/',
                },
                {
                  label: '02. Core Concepts & Architecture',
                  link: '/docs/fuzzytypo/core-concepts-and-architecture/',
                },
                {
                  label: '03. FuzzyTypoLinker Component',
                  link: '/docs/fuzzytypo/fuzzytypo-linker/',
                },
              ],
            },
            {
              label: 'Master Dashboard Suite',
              items: [
                {
                  label: '04. Tokens Studio',
                  link: '/docs/fuzzytypo/master-dashboard-tokens-studio/',
                },
                {
                  label: '05. Scene Governance',
                  link: '/docs/fuzzytypo/master-dashboard-scene-governance/',
                },
                {
                  label: '06. Health & Auto-Fix Studio',
                  link: '/docs/fuzzytypo/health-and-autofix-studio/',
                },
                {
                  label: '07. Insights & Analytics Studio',
                  link: '/docs/fuzzytypo/insights-and-analytics/',
                },
                {
                  label: '08. Settings & Pro Features',
                  link: '/docs/fuzzytypo/settings-and-pro-features/',
                },
              ],
            },
            {
              label: 'Advanced Systems & Localization',
              items: [
                {
                  label: '09. Multilingual & Localization',
                  link: '/docs/fuzzytypo/localization-and-multilingual/',
                },
                {
                  label: '10. Standalone Editor Tools',
                  link: '/docs/fuzzytypo/standalone-tools/',
                },
              ],
            },
            {
              label: 'Scripting & Troubleshooting',
              items: [
                {
                  label: '11. Runtime API & Scripting',
                  link: '/docs/fuzzytypo/runtime-api-and-scripting/',
                },
                {
                  label: '12. FAQ & Troubleshooting',
                  link: '/docs/fuzzytypo/faq-and-troubleshooting/',
                },
              ],
            },
          ],
        },
        {
          label: 'FuzzyOptimizer: Scene Optimization & Performance Studio',
          items: [
            {
              label: 'Overview & Getting Started',
              items: [
                {
                  label: 'Welcome & Overview',
                  link: '/docs/fuzzyoptimizer/',
                },
                {
                  label: '01. Getting Started',
                  link: '/docs/fuzzyoptimizer/getting-started/',
                },
                {
                  label: '02. Dashboard & Editor UI',
                  link: '/docs/fuzzyoptimizer/dashboard/',
                },
              ],
            },
            {
              label: 'Scene Doctor & Audit System',
              items: [
                {
                  label: '03. Scene Doctor',
                  link: '/docs/fuzzyoptimizer/scene-doctor/',
                },
                {
                  label: '04. Rule Reference (56 Rules)',
                  link: '/docs/fuzzyoptimizer/rule-reference/',
                },
                {
                  label: '05. One-Click Optimize',
                  link: '/docs/fuzzyoptimizer/one-click-optimize/',
                },
              ],
            },
            {
              label: 'Optimization Engine & Tools',
              items: [
                {
                  label: '06. Optimization Tools Suite',
                  link: '/docs/fuzzyoptimizer/tools/',
                },
                {
                  label: '07. Runtime Components',
                  link: '/docs/fuzzyoptimizer/runtime-components/',
                },
              ],
            },
            {
              label: 'Pipelines & Workflows',
              items: [
                {
                  label: '08. Reports, CI & Build Check',
                  link: '/docs/fuzzyoptimizer/reports-ci/',
                },
                {
                  label: '09. Profiles & Settings',
                  link: '/docs/fuzzyoptimizer/profiles-settings/',
                },
                {
                  label: '10. Writing Custom Rules',
                  link: '/docs/fuzzyoptimizer/custom-rules/',
                },
              ],
            },
            {
              label: 'Resources & Reference',
              items: [
                {
                  label: '11. Showcase Scene (Fuzzy Harbor)',
                  link: '/docs/fuzzyoptimizer/showcase-scene/',
                },
                {
                  label: '12. FAQ & Troubleshooting',
                  link: '/docs/fuzzyoptimizer/faq/',
                },
              ],
            },
            {
              label: 'Open World (2.0)',
              items: [
                {
                  label: '13. Open World & Large Worlds',
                  link: '/docs/fuzzyoptimizer/open-world/',
                },
                {
                  label: '14. Release Notes',
                  link: '/docs/fuzzyoptimizer/release-notes/',
                },
              ],
            },
          ],
        },
      ],
    }),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});

