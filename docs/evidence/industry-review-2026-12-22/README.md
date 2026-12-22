# Industry section review — 22 December 2026

Replaced the homepage’s dense industry paragraphs with four image-led panels for Healthcare & Life Sciences, Banking & FinTech, Manufacturing, and Retail & E-commerce. Each panel has a short summary, three capability labels, an industry-page link and a separately identified project or service link. The rest of the website’s detailed industry content remains available on its existing pages.

Four original editorial images were created using built-in image generation. They illustrate industry contexts rather than actual clients or projects. [Assets and exact generation prompts](../../../src/assets/industry-previews/README.md).

Reviewed the palette and typography against the existing Codeaxes site: #f6f8fc background, #ffffff panels, #12141c headings, #5e6880 body text and #2f62a8 links, using Manrope. Images carry the visual emphasis; text stays concise and left aligned.

Production-build browser checks passed at widths 320, 390, 768, 1217 and 1440: four decoded responsive images, one/two-column layouts, nine working links, visible keyboard focus, no horizontal overflow, and no tested WCAG A/AA axe violations. All four photos remain unloaded during the initial hero view and use native lazy loading, explicit dimensions and responsive WebP sizes.

Astro check (184 files, no diagnostics), production build, catalogue/link verification (49,779 internal links across 186 pages) and existing Formspree verification passed. No live forms or email submissions were made.
