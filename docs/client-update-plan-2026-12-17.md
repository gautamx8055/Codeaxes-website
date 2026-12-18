# Codeaxes client update plan — 17 December 2026

This plan covers the newly supplied report against repository baseline **42f21d9**. Its opening audit is the same report handled on 16 December; the substantial new scope starts at **“Update on 17 December 2026.”** Existing fixes are retained and rechecked when affected. Implementation was authorized in the following turn. The [18 December completion register](client-update-completion-2026-12-18.md) records the code changes, verification and remaining account/content dependencies.

The [structured implementation backlog](client-update-backlog-2026-12-17.json) preserves the detailed requirements for all 31 service pages, 23 industry pages, 37 optional child-page candidates and 19 priority technologies, with source section references. This plan supersedes the previous plan's priorities and exclusions for the new work; the earlier report remains historical evidence.

## 1. Scope decisions

- Retain all **six disciplines and 31 parent service URLs**. Extend the existing pages rather than replacing the catalogue.
- Retain all **23 industry pages**, the technology directory, existing case studies, enquiries, SEO foundations and redirects.
- Retain the **ten owner-confirmed client logos**, including their position immediately above Technologies. Keep the six affiliation/platform logos separate from clients and from any claim of an official vendor partnership.
- **Exclude Core Team, Awards and CSR**, as requested in the new report. Verified team-size statistics are a separate company metric, not a Core Team section.
- Keep the approved 60% footer treatment, hero scroll/logo docking, removed search bar, shared Gmail details and existing working enquiry forms.
- Add sub-service cards first. Create a child page only when it has a distinct commercial purpose and enough original content; the report's 37 candidates are a decision list, not an instruction to publish 37 pages automatically.
- Use approved screenshots, results, quotations, company statistics and partner credentials. Build layouts independently while those inputs are collected; do not fill them with invented evidence.

## 2. What exists and what changes

| Area | Current implementation | New work |
| --- | --- | --- |
| Homepage | Clear positioning, service disciplines, portfolio, delivery/engagement content, client gallery and technology section | Verified impact metrics; outcome-led case cards; eight directly linked enterprise-solution cards; industry problem/solution/project previews; featured insights; stronger trust links |
| Service pages | 31 pages with capabilities, stacks, implementation notes, use cases, related industries/projects, delivery, FAQs and enquiry CTAs | Named sub-service catalogues, concrete deliverables, deeper architecture, service-specific workflows and commercial distinctions |
| Industries | 23 dedicated pages with problems, workflows, features, integrations, services, stacks, FAQs and CTAs | Named “Industry-Specific Software Solutions” cards, segments, AI/automation, domain-specific security, technology and project associations |
| Technologies | 24 catalogue categories, 367 entries and 36 individual guides | Enrich priority guides; add missing individual guides where relevant; comparisons, security/scalability detail and project/industry links |
| Case studies | 21 profiles with context, contribution, technical details, stack, system diagrams and enquiries | Approved product visuals, clearer data-flow architecture, factual project metadata and attributable before/after outcomes/testimonials |
| About | Company story, catalogue counts, engagement context, client/project sections; evidence-dependent sections conditional | Real history and milestones, confirmed business metrics, delivery regions/time zones, expanded engagement-model information |
| How We Work | Homepage process and engagement overview | New `/about/how-we-work` covering actual discovery, architecture, quality, release and governance deliverables |
| Security | Shared compliance wording and FAQ guidance | New `/about/security-compliance` with reviewed security practices and evidence distinctions |
| Resources | `/insights` and three original guides already exist | Expand the existing hub into six resource categories; add comparison, cost, industry, tutorial and research content in reviewed batches |
| Contact/booking | Working enquiry form and contextual popups using Formspree | Contact FAQs, confidentiality/response expectations and a custom booking flow using Brevo for visitor/internal emails |
| SEO/performance | Metadata, canonicals, breadcrumbs, schemas, sitemaps, image optimization and prior audits | Preserve the baseline and test each expanded batch; activate account-dependent measurement and verify actual delivery |

Last recorded production homepage Lighthouse results, **16 December**: performance 94 desktop / 99 mobile, accessibility and SEO 100. These are historical baselines, not a new 17 December audit or a guarantee for the next release. See [previous verification evidence](evidence/client-review-2026-12-16/verification-summary.json).

## 3. Delivery order

| Stage | Work | Completion evidence |
| --- | --- | --- |
| 0 — Baseline and content mapping | Capture current routes, canonical ownership, existing section coverage and measurement baseline; map every new requirement to ADD, EXPAND or LINK | No missing parent pages; agreed source of company/project facts; child-page decision list |
| 1 — Highest-value pages and booking foundation | Expand the nine priority service parents below; improve homepage, Healthcare, Banking & FinTech and featured case presentation; create How We Work; build booking UI/API against durable storage | Reviewable pilot layouts; functioning booking tests with mocked mail; working existing enquiries |
| 2 — Remaining digital service and industry content | Expand the other 17 non-specialist service parents; add named solution cards across remaining industries; enrich About, engagement models, client-to-project links and Contact FAQs | Unique offerings/deliverables; correct links; complete 23-industry coverage; no copied page sections |
| 3 — Specialist engineering, technology and trust | Expand the five specialist parents; enrich 19 priority technology topics; create missing guides; publish reviewed Security and Compliance page | Specialist boundaries clear; supported tools and practices accurately described; actual case associations |
| 4 — Resources and selective child pages | Add resource categories and a first editorial batch; launch only validated child pages, using one canonical owner per offering | Useful original content, source references, distinct search intent, complete internal linking |
| 5 — Account activation and release | Configure Brevo, real availability, notifications and tracking; complete delivery/security/SEO/browser checks; release in measured batches | Actual visitor and internal emails received; no overlapping bookings; current audits and live smoke checks |

Brevo activation can happen as soon as the client supplies the account and scheduling details. It does not need to wait for every content page. A working first batch can be released while evidence-dependent content remains unpublished.

### Stage 1: nine priority service parents

| Existing page | Main addition |
| --- | --- |
| Artificial Intelligence | Ten named AI offerings, capabilities/deliverables, six industry applications and actual AI project evidence |
| Generative AI & LLM Engineering | Ten named offerings including RAG, fine-tuning, assistants, vector integration and evaluations; LLM architecture and guardrails |
| Agentic AI & AI Automation | Nine named offerings including agents, multi-agent systems and RPA; tool execution, permissions, human approvals and monitoring |
| Software Engineering | Seven named offerings; link QA, cloud, modernization and embedded work to the existing owners |
| Web Application Development | Twelve named offerings; architecture, performance, integrations, deployment and measurable web results |
| Mobile Application Development | All eight requested offerings; separate Android/Kotlin, iOS/Swift and cross-platform detail; mobile capabilities and approved app screens |
| Cloud Engineering | Distinct consulting, migration, managed cloud and cloud security groups; platform-specific AWS/Azure/GCP examples |
| Cybersecurity & Digital Trust | Consulting, penetration testing and SecOps groups; assessment scope, evidence and framework distinctions; accurate service hours |
| ERP & CRM Solutions | Separate ERP and CRM service/module sections, integration examples and selective child-page links; keep the combined overview URL |

Stage 1 also covers homepage success-story cards and the **Healthcare** and **Banking & FinTech** solution catalogues. Start case-study enrichment with projects that have approved visuals/results, then work through all 21 profiles.

### Stage 2: seventeen remaining parent pages

- Data Transformation; Data Analytics & Intelligence.
- SaaS & Platform Engineering; API Development & System Integration; Enterprise Product Development.
- Enterprise Solutions; Digital Transformation; Platform Modernisation; Managed Engineering Services.
- UI/UX Design; Product Design; Research & Insights; Service Design; 3D & Digital Experience.
- DevOps & MLOps; Quality Engineering; Digital Platforms & Integration.

The client's priority summary omits Data Transformation, Data Analytics, Service Design, 3D & Digital Experience and Digital Platforms & Integration even though its detailed scope includes them. They are explicitly included here.

### Stage 3: five specialist parent pages

Industrial IoT & Industry 4.0; Embedded Systems & Firmware Engineering; Industrial Automation & Robotics; Digital Twins & Simulation; Drones & Autonomous Systems.

Each needs named offerings, relevant devices/protocols/platforms, an architecture view, operational constraints and real project proof where available. Hardware, safety, specialist skills and assurance requirements must be reflected in the actual delivery scope.

## 4. Content and page architecture

### Service pages

Extend the current data-driven service template with optional modules rather than replacing it with 31 independent copies. Each offering record should contain its name, explanation, business problem, capabilities, deliverables, use cases, technologies and destination.

- Link cards to an existing page when that page already owns the service.
- For an offering without a separate landing page, show useful inline content or an accessible disclosure; avoid dead links and empty “coming soon” pages.
- Add a child page only for a confirmed independent offering, distinct user/search intent and enough original business/technical content. Preserve the 31 parent-service count separately from child-page counts.
- Suggested new child URLs follow `/services/{parent-slug}/{child-slug}`. Finalize the route map before publishing; no existing canonical URL is renamed.
- Keep the shared design language while varying information structure: mobile platform comparisons, ERP/CRM split sections, cloud service groups, AI architecture flows, managed-team comparison tables and design deliverable showcases.
- Include security and engagement detail relevant to that service, not identical generic paragraphs repeated across every page.

### Avoid overlapping commercial pages

| Topic overlap | Canonical ownership decision |
| --- | --- |
| Software Development Outsourcing | Managed Engineering owns the independent offer; Software Engineering links to it |
| API development vs enterprise platform integration | API page covers design/contracts/management; Digital Platforms covers cross-system orchestration, middleware and enterprise integration |
| DevOps Consulting | DevOps & MLOps owns it; Cloud Engineering links to it |
| Data Engineering Services vs Data Transformation | Enrich/link the existing Data Transformation page by default; do not create a duplicate parent |
| Big Data Development vs Big Data Engineering | One offering/page, with naming variants in copy rather than two competing URLs |
| ERP/CRM implementation vs integration | ERP/CRM owns the business systems; integration pages own the integration engineering scope |
| Product Design vs product management | Separate design/research artifacts from backlog, roadmap and delivery-management responsibilities |

The report also mentions Enterprise AI Automation, Mobile App Modernization and Managed IT Services outside its 37-row candidate table. These are captured in the backlog as additional conditional decisions.

### Industry pages

Retain the 23 existing `/about/industries/{slug}` URLs. For each solution card, include the business problem, useful features, relevant technology, service destination and a genuinely related case study when available. Extend existing workflow/integration sections instead of adding duplicates.

Healthcare adds ten named solution areas, HL7/FHIR and reviewed medical-data handling. Banking & FinTech adds twelve solution areas, including payments, lending, trading, wallets and insurance, with appropriately scoped security/compliance content. Cryptocurrency-related claims require confirmed commercial and domain capability.

Sixteen current industries have explicit named solution catalogues in the new report. The other seven—Games & Sports, IT Security & Cybersecurity, Finance & Accounting, ESG & Sustainability, Legal & Compliance Tech, Events & Ticketing, and Marketplace & Subscription Platforms—still need their own specific solution cards using the existing sector briefs.

**Routing corrections:** the report's Healthcare/Banking examples use `/industries/...`, while the live code uses `/about/industries/...`. Preserve the existing canonical routes. If the short URLs need support, add one-hop 301 aliases to the existing pages, not duplicate pages.

**Construction:** this is mentioned in the new solution list but is not one of the current 23 industries. Initially place relevant construction workflows under Real Estate/enterprise contexts. A separate industry page needs a distinct confirmed scope and content before creation.

### Technologies and resources

Preserve the directory and its categories. Of the 19 priority technology topics, 14 already have individual guides. **Angular, Vue.js, Anthropic Claude, TensorFlow and PyTorch** need individual-guide decisions; catalogue entries alone are not full landing pages.

Enrich existing guides with architecture, integration/security/scalability considerations, comparisons, FAQs, relevant industries and real project examples. Add new educational guides without implying unsupported delivery experience.

Expand `/insights` rather than building a competing empty Resources hub. Add six content categories: technology guides, development-cost guides, industry guides, comparisons, tutorials, and whitepapers/research. Every published article should link to relevant services, technologies, industries and actual project profiles where applicable. Cost guides must explain assumptions, scope and estimation methodology; published prices require a business-approved basis.

Initial editorial batch should support the first service releases: enterprise GenAI/RAG, mobile platform comparison, web architecture, cloud migration and secure integrations. Expand to the client's full topic list after useful, reviewed content exists.

### Company, trust and case studies

Create How We Work around concrete discovery/design/engineering/release/governance artifacts. Expand engagement-model suitability, team responsibilities, billing basis and client obligations using actual commercial terms.

Build the Security and Compliance page from reviewed security practices, data protection, access/encryption, secure SDLC, vulnerability handling, incident response, cloud security, business continuity and governance. Distinguish credentials held, implementation experience and frameworks considered.

A company timeline needs dates and events. “Our Impact in Numbers” needs sourced years, delivered projects, clients, countries, team size, industries and AI/ML delivery counts. Catalogue counts must not be relabelled as completed projects, actual customers or years of experience.

Case studies need approved screenshots/video, a readable architecture/data-flow view, outcome measurements with period/baseline, and attributed feedback. Keep explanatory system diagrams clearly identified. Link client logos to projects only where the brand-to-project relationship is established; the presence of a logo does not authorize inventing a corresponding project result.

## 5. Custom consultation booking with Brevo

The requested experience is a custom scheduling flow on this site. Proposed entry points: hero Book Consultation, shared booking CTAs and a booking section on Contact, with `/book-consultation` as the direct page. Ordinary enquiry forms continue using the current Formspree endpoint unless migration is separately requested.

### Visitor flow

1. Choose consultation type/service and view duration.
2. Choose a date, visitor timezone and an available time.
3. Enter name, email, company and a short requirement; carry service/industry context from the referring page.
4. Review the selected time and submit once.
5. Receive a booking reference and email confirmation with the correct time, location/link, calendar details and management links.
6. Receive cancellation/reschedule updates; reminders follow the agreed policy.

The calendar must work with keyboard navigation, clear date/time labels, phone layouts and an accessible alternative to a visual date grid. Invalid or unavailable slots must have a useful recovery path.

### Backend and availability

- Use Astro server endpoints for availability, booking creation, cancellation/rescheduling and provider callbacks; lazy-load the booking UI to protect initial page performance.
- Persist hosts, availability rules, date overrides, bookings and notification status in a durable database. The current local-file inbox is not a production appointment store; Vercel Functions' filesystem is not durable shared booking storage. See [Vercel runtime filesystem guidance](https://vercel.com/docs/functions/runtimes#file-system-support).
- Store appointment instants in UTC and retain IANA timezones for display and availability rules. Test daylight-saving boundaries for international visitors.
- Calculate working windows, notice period, buffers, horizon and busy periods on the server. Prevent overlapping bookings atomically, including concurrent requests and buffer time; disabling a button in the browser is insufficient.
- Use idempotent booking requests so retries do not create duplicate appointments. Store notification jobs/status so email failures can be retried without losing the booking.
- Confirm whether busy periods come from Google/Outlook calendar integration or owner-managed rules and overrides. Database bookings alone cannot detect meetings created elsewhere. Automatic calendar sync and meeting-link generation need the selected provider connection.
- Use authorized, expiring management tokens for cancellation/rescheduling, validate inputs, rate-limit requests, and keep booking details/tokens out of public indexing, logs and analytics payloads.

### Brevo emails and activation

Send separate transactional messages to the visitor and configured internal recipients, with booking details and the correct timezone. Keep the API key server-side. Brevo supports transactional sending through its Messaging API and requires sender setup before sending. Configure the account, sender/domain and templates when supplied. See [Brevo transactional email guide](https://developers.brevo.com/docs/send-a-transactional-email).

Propose a verified Codeaxes-domain From address and retain `codeaxesonly@gmail.com` as Reply-To/internal destination where appropriate; the exact sender and recipient list need owner confirmation. Do not assume a displayed Gmail address establishes a verified sending domain.

Track provider message IDs and sent/delivered/bounce/failure events through supported authenticated callbacks. Accepted API requests are not the same as inbox delivery. See [Brevo transactional webhooks](https://developers.brevo.com/docs/transactional-webhooks).

Build and test the flow using mocked delivery first. Activate public scheduling once real availability, durable storage and the Brevo account are configured and both recipient paths are verified. The existing project-enquiry path remains available during this setup.

Brevo email delivery does not by itself choose or configure the CRM. If Brevo CRM is also wanted, define contact/deal fields, lead status and consent separately; otherwise preserve the existing CRM decision as an outstanding integration item.

## 6. Inputs needed from the client

| Input | Why it is needed | Work that can proceed alongside it |
| --- | --- | --- |
| Commercially offered sub-services and priorities | Accurate offerings and selective child-page scope | Data model, reusable modules, link/overlap mapping and draft copy |
| Company history, delivery regions and verified business metrics | Timeline, global-delivery and impact sections | Layout and metric definitions |
| Project screenshots/video, measurement sources and approved feedback | Real portfolio visuals and outcomes | Architecture diagrams, factual page structure and project mapping |
| Official partnership/certification evidence, if claimed | Accurate trust and partnership sections | Existing technology/affiliation displays remain available |
| Brevo account/API key, registered sender and internal recipients | Real client/internal transactional email delivery | Booking UI, server interfaces and mocked email tests |
| Hosts, working hours/timezone, duration, buffers, notice/horizon and busy-calendar choice | Correct bookable slots | Calendar UI and availability engine tests |
| Meeting location/link and cancellation/reminder policy | Accurate confirmations and booking management | Template layouts and token-based management flow |
| Durable database and deployment environment | Shared reservations, overlap protection and delivery status | Adapter interfaces and isolated persistence tests |
| Response-time commitment, NDA wording and support/commercial terms | Accurate Contact and engagement information | FAQ structure and existing form preservation |
| GA4/Search Console/CRM/Business Profile access where applicable | Live conversion/indexing/lead tracking and ongoing reporting | Tracking hooks, documentation and local validation |

Credentials should be configured in the deployment environment; they are not required to appear in this document or public website code. Core Team, Awards and CSR inputs are not requested for this scope.

## 7. Acceptance and release checks

For each content batch: verify coverage against the backlog, unique useful copy, correct existing/candidate links, metadata/canonicals/schema, headings, image sizing/alt text, no new duplicate pages and a sitemap containing only publishable pages. Check actual desktop/tablet/phone layouts and compare performance against the recorded baseline.

For booking: test simultaneous overlapping requests, stale slots, double-click/retry, timezone/DST, disabled dates, cancellation/rescheduling, provider outages, queued delivery/retry, both recipient inboxes, webhook authentication, privacy and existing enquiry fallback. Preserve enquiry/source context and record conversion only after the appropriate successful action.

For release: run `npm run check`, production build, relevant existing verification scripts, all-route/link/status checks, targeted accessibility/keyboard checks and Lighthouse on affected templates. Validate Vercel functions and GitHub base-path behavior. Distinguish lab TBT from real-user INP, and local schema checks from Google rich-result eligibility.

Deliver a page-by-page completion register, screenshots, updated audit evidence, new/redirected URLs, booking-delivery evidence and a concise list of remaining client/account dependencies. Recheck live routes and genuine email delivery after deployment. Continue the earlier account-dependent SEO/CRM/local-profile tasks without treating them as already complete.

## 8. Recommended first implementation batch

1. Freeze the current route/client-logo baseline and map sub-services to existing owners.
2. Build the optional offering-card/architecture modules and pilot Artificial Intelligence, Mobile Development and Cloud Engineering using their different information structures.
3. Expand the other six Stage 1 parents, Healthcare and Banking, while the client supplies business/project evidence.
4. Build the reusable booking flow and durable availability/notification backend in parallel; connect Brevo when the promised account arrives.
5. Review that first batch, add approved homepage/case outcomes, verify and release it, then continue Stages 2–4.

No fixed completion date is assigned until commercial scope, content inputs and booking account dependencies are known. The batches above provide reviewable milestones without holding all useful content for one large release.
