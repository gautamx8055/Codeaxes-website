# Client report implementation — 16 December 2026

Source: the supplied Codeaxes bug/improvement report and both screenshot references. The current industry taxonomy supersedes the November industry list. The footer reference supplies layout direction; competitor brands and business units are not copied.

## Delivery order

1. **Shared UI and enquiries:** descriptive hero subheading; distinct practice links; six-column footer above a wordmark with 60% of its letter height visible; contact form in the contact hero; consultation form on all Codeaxes pages; shared Gmail contact details.
2. **Useful content and trust:** 31 service pages with implementation and acceptance details; 23 individual industry pages; technology readiness tiers; case-study metadata, challenges, system diagrams, solution, stack and enquiry context; original engineering insights. Remove unverified endorsements and gate claims requiring publication evidence.
3. **Search foundations:** unique metadata, self-canonicals, consistent slash policy, breadcrumbs, schema, indexable XML/HTML sitemaps, crawler policy, llms.txt, legal pages, and topic-to-page map.
4. **Lead handling and security:** optional budget, required industry/timeline/consent, validation and spam trap, source/page attribution, grounded assistant handoff, optional consent-based GA4, bounded API requests, security headers, and dependency updates.
5. **Verification and release:** source/catalogue checks, every route/link/metadata/schema, three viewport sizes, keyboard and accessibility checks, mocked form deliveries, Lighthouse by template, adapter packaging, and deployment smoke checks. Record remaining external dependencies explicitly.

Machine-readable progress: [client-improvement-status.json](client-improvement-status.json).

## Publication and account work still required

- Confirm names, roles, biography permissions, founding milestones, awards, client/logo permissions, testimonials, product screenshots and measurable project results. Add only approved evidence to `src/data/publication-approvals.json`; unsupported sections remain unpublished. No fabricated people or achievements are used to fill these sections.
- Confirm the existing Formspree form's notification recipients include **codeaxesonly@gmail.com** and perform an owner-observed delivery check. Changing visible email text does not change Formspree's account settings.
- Choose the CRM and connect the existing Formspree endpoint to it through its supported integration or authenticated server-side automation. Map name, email, company, industry, service, requirement, optional budget, timeline, consent, `lead_source`, `landing_page`, and `page_path`; assign a status and owner there. No browser-exposed CRM credential or guessed webhook destination is added.
- Supply `PUBLIC_GA4_MEASUREMENT_ID` and ownership tokens (`PUBLIC_GOOGLE_SITE_VERIFICATION`, `PUBLIC_BING_SITE_VERIFICATION`) in the host environment, then rebuild. Cookie-based GA4 loads only after opt-in. `generate_lead` fires after an accepted form response, with form/source/path only; personal details are excluded. Verify DebugView and Search Console access in the owner's accounts.
- Review the actual retention and legal-controller arrangements against the privacy/terms drafts. Hosting-provider cookieless measurement is separate from the site's optional GA4 integration; Cloudflare dashboard settings require account access.
- Verify the Bengaluru office and Google Business Profile. Review Vercel's preferred-domain setting and Cloudflare DNS/redirect configuration; never add competing dashboard redirect rules blindly.
- No localized market pages or hreflang alternatives are invented. Publish distinct regional content only when the company supplies market-specific information and translations where relevant.
- Business-profile publication, backlink outreach, social sharing, and monthly reports require the owner's account access and authorization. These are separate from this code release.

## Ongoing measurement

After account activation, compare Search Console indexed pages, impressions, clicks, search queries, and errors with GA4 sessions and accepted-enquiry conversions. Review monthly; refresh high-value pages quarterly. Re-run lab audits after major releases and use field Core Web Vitals for real-user LCP, INP and CLS. Lab checks do not establish field INP.

## Dependency maintenance

Compatible Astro/adapter updates plus targeted patched transitive overrides remove the audited vulnerabilities without downgrading adapters. Overrides for `css-what`, `path-to-regexp`, `tar`, `glob`, and `minimatch` must be rechecked when upstream dependency ranges catch up. Validate Node, Vercel, Netlify and base-path builds after changes.

## Client-logo clarification — 16 December 2026

The owner identified the ten supplied non-affiliation marks as clients and requested their restoration. The confirmed names are now recorded in `src/data/publication-approvals.json`. The homepage gallery appears directly above Technologies, and the Our Clients page is indexable and included in the sitemap. Affiliation/platform logos remain separate. The original files remain in `public`; the galleries use their existing optimized assets and the corrected DLF SVG. Other evidence-dependent sections remain unchanged.
