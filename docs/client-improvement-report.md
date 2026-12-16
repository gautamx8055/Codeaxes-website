# Client report implementation and verification — 16 December 2026

The requested Codeaxes implementation is complete in code, with account activation and factual publication dependencies still outstanding. This is not a declaration that the client's full definition of done has been met. See the [execution plan](client-improvement-plan.md), [status register](client-improvement-status.json), and [verification evidence](evidence/client-review-2026-12-16/verification-summary.json).

## Changes and evidence

| Area | Before | Implemented |
| --- | --- | --- |
| Hero and header | Brand statement without an immediate service explanation; grouped practice destinations | Immediate software/AI/cybersecurity/transformation subheading; distinct practice links; existing scroll reveal and logo docking preserved |
| Footer | Previous compact footer and larger wordmark exposure | Navy/blue six-column directory, real portfolio/service/industry links, contact information, Kuroaxe partner band and approximately 60% visible CODEAXES letters |
| Enquiries | Contact details dominated the first screen; popup limited to homepage | Form in the contact hero, contextual consultation popup across Codeaxes, industry/timeline/consent fields, optional budget, validation, attribution and retry behavior |
| Service and industry depth | Broad descriptions and an industry directory | 31 service pages with unique implementation/use-case/acceptance guidance; 23 industry pages with problems, workflows, features, integration options, stacks, related services and FAQs |
| Technology clarity | A broad undifferentiated ecosystem | Core software/platform technologies, specialist engineering, and emerging/R&D tiers; specialist feasibility qualifiers |
| Case studies and About | Limited project metadata and sections; unverified testimonials and claims | Project metadata/challenges/solution/stack/system diagrams/related enquiries; factual catalogue counts; conditional publication of approved leadership, milestones, awards and references |
| Trust | Fictional Codeaxes quotes and unapproved logo associations; Kuroaxe prototype people and results | Unverified endorsements/marks removed from public display; numerical case results gated; Kuroaxe examples rewritten as concepts with measurement criteria |
| Search | Incomplete shared metadata/schema/legal resources | Self-canonicals, unique metadata, breadcrumbs, WebSite/WebPage/Service/Article/FAQ data where applicable, sitemap filtering, robots policy, llms.txt, privacy/terms, HTML sitemap and three original insights |
| Security and delivery | Vulnerable dependency tree; unbounded API payloads | Patched dependencies, request byte/type/shape limits, consent/phone/industry checks, rate limits, server-side AI boundaries and Vercel security headers |
| Deployment correctness | Adapter-specific request assumptions and base-path link risk | Vercel-compatible client identification and corrected subfolder privacy link; Node/Vercel/Netlify/base-path builds checked |

The [topic-to-page map](keyword-page-map.csv) and [search intent notes](search-intent-notes.md) describe the initial editorial targets. No search-volume or ranking claims are made.

## Visual review

- [Footer before](evidence/client-review-2026-12-16/before-footer.png) → [footer after](evidence/client-review-2026-12-16/footer-1440.png), with [mobile layout](evidence/client-review-2026-12-16/footer-390.png).
- [Contact before](evidence/client-review-2026-12-16/before-contact.png) → [desktop form](evidence/client-review-2026-12-16/contact-1440.png) and [mobile form](evidence/client-review-2026-12-16/contact-390.png). The mobile heading was tightened after review so several fields appear in the first screen.
- [Mobile hero](evidence/client-review-2026-12-16/hero-390.png) and [consultation dialog](evidence/client-review-2026-12-16/consultation-390.png). Delaying modules produced zero measured heading movement at the two tested sizes; the same centred logo docks into the header after scrolling.

## Verification results

- Astro/TypeScript: zero diagnostics. Catalogue checks retain all 31 services, 10 practices and 367 technology entries, with the updated 23-industry scope.
- 146 built HTML pages and **36,693 internal links** checked. Browser crawl: **145 pages × 390/768/1440px = 435 checks**, with no horizontal overflow, missing H1/language/metadata, duplicate IDs, missing image attributes, invalid JSON-LD parsing, or duplicate indexable titles/descriptions.
- **141 indexable sitemap URLs** checked against built canonical pages. Thirteen legacy service redirects return 301 and reach a 200 destination. Unknown routes return a real 404. robots.txt and llms.txt respond successfully.
- Targeted axe WCAG A/AA checks: zero violations across homepage, contact, service, industry, case, technology, insight and Kuroaxe contact templates, plus open consultation dialogs, on phone and desktop.
- Mocked forms: empty/invalid/consent checks, optional budget, rejected-response retention, successful reset, retry, duplicate prevention, native POST fallback, and contextual prefill. Header/mobile menu and assistant-to-form handoff checked. HTML-like assistant output stays escaped.
- Consent fixture: no GA4 load before permission, opt-in loads once, conversion events follow accepted submissions, and revocation disables further events. No visitor details are included in those conversion events.
- API checks: malformed/non-object payloads, streamed-size overflow, consent, industry, phone, spam traps, and unsupported business-claim handling. Vercel function startup validates routes without sending messages or saving records.
- Node, Vercel, Netlify and GitHub subfolder builds passed. Complete npm dependency audit: **zero known vulnerabilities** at verification time. No credential-like values detected in the tracked change set.

These are local checks, not certification, Google rich-result eligibility, or proof of delivery into the business inbox. Rich Results Test/Search Console review and real field INP require external verification.

## Lighthouse

Production builds tested locally with Lighthouse 13.7.0. The paired local homepage baseline was already fast; these changes preserve it while adding the requested content. Local hosting excludes the production network/CDN and is not a PageSpeed guarantee.

| Template | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage, desktop, before → after | 100 → 100 | 100 | 100 | 100 | 0.41s → 0.41s | 0.006 |
| Homepage, mobile, before → after | 98 → 98 | 100 | 100 | 100 | 1.96s → 1.96s | 0 |
| AI service, mobile | 99 | 100 | 100 | 100 | 1.67s | 0 |
| Product service, mobile | 99 | 100 | 100 | 100 | 1.67s | 0 |
| Enterprise service, mobile | 100 | 100 | 100 | 100 | 1.51s | 0 |
| Design service, mobile | 100 | 100 | 100 | 100 | 1.51s | 0 |
| Cloud service, mobile | 100 | 100 | 100 | 100 | 1.51s | 0 |
| Specialist service, mobile | 99 | 100 | 100 | 100 | 1.67s | 0 |
| Industry, mobile | 100 | 100 | 100 | 100 | 1.51s | 0 |
| Case study, mobile | 100 | 100 | 100 | 100 | 1.51s | 0 |
| Contact, mobile | 100 | 100 | 100 | 100 | 1.51s | 0 |

Agentic-browsing scores were 100 in the template runs. TBT was 0–10ms; TBT is not field INP. Remaining lab diagnostics include unused shared CSS and server compression/caching differences on the local preview; no score improvement is inferred from sub-millisecond variation.

## Remaining dependencies

1. Actual and approved client marks, testimonials, leadership identities, milestones, awards, certifications, product screenshots, measured case outcomes and relevant market statistics. Existing portfolio narratives still require owner factual review; system diagrams are not product screenshots.
2. Confirm Formspree's notification destination includes **codeaxesonly@gmail.com** and verify a real enquiry in the owner's inbox. Mock tests did not send inbox messages.
3. Select the CRM, configure authenticated delivery/notifications/status mapping, and supply analytics/Search Console identifiers. The integration points exist; no CRM destination or account identifier was guessed.
4. Verify office/Google Business Profile, preferred-domain settings in Vercel/Cloudflare, hosting measurement settings, legal/retention details, and Google structured-data interpretation.
5. Regional content, business profiles, outreach/social sharing, search visibility monitoring, monthly reporting and quarterly refreshes need approved business information and the relevant accounts. They have not been performed by this code release.

## Production release verification

Implementation commit **be0e66f** was pushed to `main`; Vercel and GitHub Pages report successful deployment. The new footer, Gmail contact details, and industry route are visible at [codeaxes.com](https://www.codeaxes.com/).

Live homepage Lighthouse results: **94 desktop / 99 mobile performance**, with **100 accessibility, best practices, SEO and agentic browsing** on both runs. Desktop LCP was 1.2s and CLS 0.009; mobile LCP was 1.6s and CLS 0; both had 0ms TBT. The preceding production desktop baseline was 93; a one-point difference is not evidence of a durable performance gain.

Phone and desktop production checks confirmed the consultation popup and new industry canonical. The guarded chat request returned 200 using the local grounded answer, invalid enquiry data returned 400 without saving a record, and an unknown route returned 404. The HTTPS apex redirects once with 308 to the preferred www host. The live response includes the new security headers. No real enquiry notification or CRM delivery was sent or verified.

## Client-logo restoration following owner clarification

The owner confirmed the ten supplied non-affiliation marks as clients and asked for their restoration. DLF, Disney, MINI, Prime Video, Skullcandy, Spotify, Swiggy, Tata Motors, WD and Zepto now appear directly above Technologies on the homepage and on the Our Clients page; the existing About portfolio gallery also uses the confirmed registry. The original public files are retained, with optimized gallery assets and the corrected DLF mark. Six affiliation/platform logos remain separate.

The Clients page is indexable again, bringing the current sitemap to 142 URLs. Build, type, catalogue/link checks and phone/desktop image-loading and placement checks passed. The earlier audit figures above describe the preceding release. Company identities, testimonials, case metrics and account activation remain separate outstanding items.
