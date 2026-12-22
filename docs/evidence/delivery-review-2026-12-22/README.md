# Delivery and client-logo review — 22 December 2026

Consolidated the homepage’s seven-stage process and separate five-phase engagement timeline into one delivery section. The obsolete EngagementOverview component is removed. A compact engagement-options summary links to the full comparison on How We Work; the existing `#engagement` anchor is retained within the unified section.

The seven-stage selector shows one panel with its purpose, collaboration and expected outputs. Entry animation draws the progress line and reveals the panel once; user selection animates the incoming panel and line. There is no automatic stage cycling. Keyboard interaction includes left/right, Home/End and normal Tab order. Non-selected panels are hidden and inert; reduced motion disables the animations. Without JavaScript, all seven stages remain readable.

Removed the two per-logo “View project profile” links from the shared client gallery across Home, About and Clients. All ten logos, their labels, the gallery’s general portfolio link and its position above Technologies are retained.

Validated the production build at 320, 390, 768, 1217 and 1440 pixels: one delivery section; seven selectable stages; previous/next controls; visible focus; rapid stage changes; entry/selection animations; reduced motion; no-JavaScript fallback; ten logos with no per-logo project links; no horizontal overflow; no tested WCAG A/AA axe violations. See results.json and the desktop/mobile previews.

Astro check: 184 files, no errors, warnings or hints. Production build, catalogue/assistant/filter verification (49,769 internal links across 186 pages) and existing Formspree verification passed. No live form or email submissions were made.
