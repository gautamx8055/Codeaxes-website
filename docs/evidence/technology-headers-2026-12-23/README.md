# Technology header review — 23 December 2026

The catalogue and all 41 technology guides now share an image-backed header with a side enquiry form. On narrow screens the form follows the page introduction.

- [Desktop preview](desktop.webp), [mobile preview](mobile.webp), [catalogue preview](catalogue.webp).
- [Results](results.json): 24 responsive layout checks, four whole-page accessibility checks, mocked form validation/error/retry/success tests, and native POST fallback. No live submissions were sent.
- All 42 technology pages include a unique form, technology context, one H1 and unique IDs. Existing full contact-form behavior and consultation modal were checked.
- Local mobile Lighthouse: performance 98, accessibility 100, best practices 100, SEO 100; LCP 2.3 s, TBT 10 ms, CLS 0. These are local lab measurements, not production field data.
- The original illustrative image is stored in [the asset folder](../../../src/assets/technology-hero/README.md), with generation prompts recorded there. Astro emits approximately 13, 25 and 46 kB responsive variants.
