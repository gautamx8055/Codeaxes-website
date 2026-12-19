# Client update implementation — 18 December 2026

Implemented against baseline `42f21d9`, following the 17 December report and the owner’s instruction to select suitable child pages and push the finished changes. Account activation and evidence-dependent claims remain separate from the completed website code.

## Delivered

- Preserved all six disciplines, 31 parent services, 23 industries, 21 project profiles, original URLs and the technology catalogue. The ten owner-confirmed client logos remain immediately above Technologies and on About/Clients; six affiliation/platform logos remain separate. Tata Motors and WD link to their documented project profiles.
- Added 367 named service offerings with scoped problems, capabilities, deliverables, use cases and technology context. Added reference architecture, evaluation/security boundaries and distinct delivery steps for every parent. Mobile, ERP/CRM, cloud, managed teams, modernisation and design use additional relevant structures.
- Added 150 named industry software solutions, sector segments, domain AI/security context and related services/project links across all 23 industries. Added 24 one-hop short-industry aliases, including `/industries/healthcare`, without changing canonical ownership.
- Published 13 focused child-service pages, five new technology guides (41 total), architecture/security/performance detail for 19 priority guides, and 18 original articles (21 total) across six resource categories. Cost guides explain scope and estimation rather than invent prices.
- Expanded the homepage with eight enterprise-solution links, four industry previews, resource previews and delivery/security links. Added How We Work, Security and Compliance, contact FAQs, timezone collaboration and engagement-model detail. Core Team, Awards and CSR are excluded.
- Added a logical data-flow illustration for every case study, related technology/industry links and publication-gated layouts for approved screenshots, measured outcomes and testimonials. Removed unapproved audience-size figures from public narrative as well as headline metrics.
- Built the consultation popup, direct page, Contact entry point and private management page. Preserved working Formspree enquiries as the fallback. Booking uses UTC/IANA timezone conversion, PostgreSQL range exclusion, idempotent requests, signed/expiring management links, versioned cancellation/rescheduling, a durable email outbox, authenticated worker/webhooks and separate visitor/internal messages with calendar attachments.

## Page completion register

| Parent service | Named offerings | Status |
| --- | ---: | --- |
| [Artificial Intelligence](/services/artificial-intelligence) | 10 | Expanded |
| [Generative AI & LLM Engineering](/services/generative-ai-llm-engineering) | 10 | Expanded |
| [Agentic AI & AI Automation](/services/agentic-ai-ai-automation) | 9 | Expanded |
| [Data Transformation](/services/data-transformation) | 10 | Expanded |
| [Data Analytics & Intelligence](/services/data-analytics-intelligence) | 10 | Expanded |
| [Software Engineering](/services/software-engineering) | 7 | Expanded |
| [Web Application Development](/services/web-application-development) | 12 | Expanded |
| [Mobile Application Development](/services/mobile-application-development) | 8 | Expanded |
| [SaaS & Platform Engineering](/services/saas-platform-engineering) | 10 | Expanded |
| [API Development & System Integration](/services/api-development-system-integration) | 12 | Expanded |
| [Enterprise Product Development](/services/enterprise-product-development) | 9 | Expanded |
| [Enterprise Solutions](/services/enterprise-solutions) | 8 | Expanded |
| [ERP & CRM Solutions](/services/erp-crm-solutions) | 16 | Expanded |
| [Digital Transformation](/services/digital-transformation) | 10 | Expanded |
| [Platform Modernisation](/services/platform-modernisation) | 12 | Expanded |
| [Managed Engineering Services](/services/managed-engineering-services) | 10 | Expanded |
| [UI/UX Design](/services/ui-ux-design) | 11 | Expanded |
| [Product Design](/services/product-design) | 9 | Expanded |
| [Research & Insights](/services/research-insights) | 10 | Expanded |
| [Service Design](/services/service-design) | 7 | Expanded |
| [3D & Digital Experience](/services/3d-digital-experience) | 10 | Expanded |
| [Cloud Engineering](/services/cloud-engineering) | 32 | Expanded |
| [Cybersecurity & Digital Trust](/services/cybersecurity-digital-trust) | 26 | Expanded |
| [DevOps & MLOps](/services/devops-mlops) | 18 | Expanded |
| [Quality Engineering](/services/quality-engineering) | 16 | Expanded |
| [Digital Platforms & Integration](/services/digital-platforms-integration) | 12 | Expanded |
| [Industrial IoT & Industry 4.0](/services/industrial-iot-industry-4-0) | 13 | Expanded |
| [Embedded Systems & Firmware Engineering](/services/embedded-systems-firmware-engineering) | 10 | Expanded |
| [Industrial Automation & Robotics](/services/industrial-automation-robotics) | 10 | Expanded |
| [Digital Twins & Simulation](/services/digital-twins-simulation) | 10 | Expanded |
| [Drones & Autonomous Systems](/services/drones-autonomous-systems) | 10 | Expanded |

| Industry | Named solutions | Status |
| --- | ---: | --- |
| [Education](/about/industries/education) | 8 | Expanded |
| [Games & Sports](/about/industries/games-sports) | 6 | Expanded |
| [IT Security & Cybersecurity](/about/industries/it-security-cybersecurity) | 6 | Expanded |
| [Real Estate](/about/industries/real-estate) | 5 | Expanded |
| [Entertainment & Media](/about/industries/entertainment-media) | 8 | Expanded |
| [Travel & Tourism](/about/industries/travel-tourism) | 4 | Expanded |
| [Aviation](/about/industries/aviation) | 4 | Expanded |
| [Government & Public Sector](/about/industries/government-public-sector) | 4 | Expanded |
| [Manufacturing](/about/industries/manufacturing) | 8 | Expanded |
| [Healthcare & Life Sciences](/about/industries/healthcare-life-sciences) | 10 | Expanded |
| [Finance & Accounting](/about/industries/finance-accounting) | 6 | Expanded |
| [Banking & FinTech](/about/industries/banking-fintech) | 12 | Expanded |
| [Retail & eCommerce](/about/industries/retail-e-commerce) | 8 | Expanded |
| [Logistics & Supply Chain](/about/industries/logistics-supply-chain) | 8 | Expanded |
| [Automotive & Mobility](/about/industries/automotive-mobility) | 8 | Expanded |
| [Energy & EV Mobility](/about/industries/energy-ev-mobility) | 8 | Expanded |
| [ESG & Sustainability](/about/industries/esg-sustainability) | 6 | Expanded |
| [Legal & Compliance Tech](/about/industries/legal-compliance-tech) | 6 | Expanded |
| [HR & Workforce Management](/about/industries/hr-workforce-management) | 4 | Expanded |
| [Events & Ticketing](/about/industries/events-ticketing) | 6 | Expanded |
| [Marketplace & Subscription Platforms](/about/industries/marketplace-subscription-platforms) | 6 | Expanded |
| [Restaurants & Food Tech](/about/industries/restaurants-food-tech) | 5 | Expanded |
| [Agriculture & AgriTech](/about/industries/agriculture-agritech) | 4 | Expanded |

## Published child pages

- `/services/artificial-intelligence/ai-consulting`
- `/services/generative-ai-llm-engineering/rag-development`
- `/services/agentic-ai-ai-automation/ai-agent-development`
- `/services/agentic-ai-ai-automation/rpa-development`
- `/services/web-application-development/progressive-web-app-development`
- `/services/mobile-application-development/android-app-development`
- `/services/mobile-application-development/ios-app-development`
- `/services/erp-crm-solutions/erp-development`
- `/services/erp-crm-solutions/crm-development`
- `/services/cloud-engineering/cloud-migration`
- `/services/cybersecurity-digital-trust/penetration-testing`
- `/services/managed-engineering-services/dedicated-development-team`
- `/services/quality-engineering/test-automation`

The other proposed child topics remain useful inline offerings or links to the existing canonical owner. This avoids multiple thin pages for the same scope. The decision was made under the owner’s delegated choice; no new parent-service count is claimed.

## Verification

- Astro check: 183 files, no errors, warnings or hints. Production Node and Vercel builds passed. Vercel uses its supported Node 24 runtime.
- Root catalogue, metadata, schema and internal-link validation passed across 186 content pages; base-path preview validation passed across 223 HTML files including redirect fallbacks. Exact original catalogue naming and ordering are retained.
- Formspree, header, request-safety and catalogue/assistant/filter checks passed. QA did not submit live enquiries.
- Browser review covered 15 routes on desktop, six affected templates on phone/tablet, the popup, timezone selection, review/confirmation, slot conflict and preserved inputs. No tested WCAG A/AA axe violations or console errors. Screenshots and results: [browser evidence](evidence/client-update-2026-12-18/browser-review.json).
- Isolated PostgreSQL tests cover simultaneous overlap rejection, buffers, idempotency, DST skipped/repeated times, token forgery/expiry, stale updates, cancellation/release, notification retry, separate recipients, callback precedence and endpoint authorization/input/privacy. Email was strictly mocked: [booking evidence](evidence/client-update-2026-12-18/booking-tests.json).
- Local standalone homepage Lighthouse: desktop 100/100/100/100; mobile 92/100/100/100 (performance/accessibility/best practices/SEO). Standalone HTML is uncompressed; hosting compression and real-user conditions differ. The final illustration optimization improved the local mobile result to 95/100/100/100 with 200 ms TBT; individual timing samples vary between runs. These are lab measurements, not real-user INP guarantees. Live route verification is in the evidence folder.

## Production verification

Vercel reported success for code commit `26b75a7`. Fifteen live route/API checks passed, including the private management page’s noindex directive, the short Healthcare redirect, all ten client names above Technologies, and the honest `enabled:false` scheduling state. The full browser review also passed against production with no real form submission or booking. A final follow-up release adds responsive WebP discipline illustrations to reduce initial DOM/rendering cost while retaining the same visual designs.

Final production check on **19 December** confirmed Vercel deployment success for `aa5a3fe` and the responsive illustrations, consultation trigger and client-gallery order. Mobile Lighthouse measured **98 performance, 100 accessibility, 100 best practices and 100 SEO**, with 1.4 s FCP, 2.2 s LCP, 20 ms TBT and zero CLS. This is a lab sample, not a field-INP guarantee. See [live audit summary](evidence/client-update-2026-12-18/live-lighthouse-2026-12-19.json).

## Remaining activation and approved content

1. Configure the dedicated production booking database, verified Brevo sender/API key, private worker schedule and webhook. Confirm the meeting instructions and verify both real inboxes before enabling scheduling. Default availability is 30 minutes, weekdays 09:00–18:00 Asia/Kolkata, 24-hour notice, 15-minute after-buffer, 30-day horizon. Availability is owner-managed; there is no Google/Outlook sync. See [booking operations](consultation-booking.md).
2. Supply approved company dates/metrics and project visuals, measured before/after outcomes and attributed quotations. Their layouts are implemented but stay unpublished without evidence. Add approved records to `publication-approvals.json` and `case-evidence.json`; catalogue counts are not presented as delivery results.
3. Analytics, Search Console, CRM and Business Profile activation still require the respective accounts/identifiers. Existing consent-aware tracking hooks are preserved; booking conversion events contain no contact details or private token. No credential, certification or partnership claim has been invented.

## Publication data

`src/data/case-evidence.json` is keyed by case slug. Each approved entry requires `approved: true`, `approvalSource`, `approvedOn`, `metrics`, and `screenshots`; an optional attributed `testimonial` can be added. Metrics record label, before, after, period and method. Screenshot records include local src, descriptive alt, caption, width and height. Confirm asset rights and confidentiality before publication. Company metrics require value, label, source and asOf in the publication approvals file. Milestones retain their existing dated-entry format.
