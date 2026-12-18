import names from './industry-solution-names.json';
import type { Industry, ServiceSlug } from '../types';
const additional: Record<string, string[]> = {
  'games-sports': [
    'Sports Management Platforms',
    'Tournament and League Management',
    'Fan Engagement Applications',
    'Gaming Operations Platforms',
    'Player Analytics',
    'Sports Streaming Integrations',
  ],
  'it-security-cybersecurity': [
    'Security Operations Platforms',
    'Risk and Controls Management',
    'Incident Case Management',
    'Identity and Access Workflows',
    'Vulnerability Remediation Tracking',
    'Security Evidence Automation',
  ],
  'finance-accounting': [
    'Accounting Platforms',
    'Financial Reconciliation',
    'Expense Management',
    'Audit and Reporting Workflows',
    'Invoice Processing Automation',
    'Cash Flow Dashboards',
  ],
  'esg-sustainability': [
    'ESG Data Collection',
    'Carbon Accounting',
    'Sustainability Reporting',
    'Supplier Data Portals',
    'Evidence and Audit Trails',
    'Energy Usage Analytics',
  ],
  'legal-compliance-tech': [
    'Contract Lifecycle Management',
    'Legal Document Automation',
    'Regulatory Change Workflows',
    'Compliance Case Management',
    'Risk and Obligation Tracking',
    'Controlled Legal Knowledge Search',
  ],
  'events-ticketing': [
    'Event Discovery and Registration',
    'Ticketing and Seat Management',
    'QR Check-In',
    'Organizer Operations',
    'Event Partner Integrations',
    'Attendance Analytics',
  ],
  'marketplace-subscription-platforms': [
    'Multi-Sided Marketplaces',
    'Consultation Marketplaces',
    'Creator Subscriptions',
    'Subscription Billing',
    'Provider Onboarding',
    'Revenue and Commission Operations',
  ],
};
const contexts: Record<string, { segments: string[]; ai: string; security: string }> = {
  education: {
    segments: ['Schools and institutions', 'Training providers', 'Learners and educators'],
    ai: 'Assess assisted content search, learner-support triage and reporting against student permissions and a human review process.',
    security:
      'Student/staff roles, learner privacy, consent, accessible experiences and appropriate handling of assessment records.',
  },
  'games-sports': {
    segments: ['Sports organizations', 'Tournament operators', 'Gaming and fan platforms'],
    ai: 'Evaluate moderation assistance, engagement analysis and performance summaries with transparent rules and review for contested outcomes.',
    security:
      'Participant identity, age/consent requirements, payment integrity, moderation controls and event abuse prevention.',
  },
  'it-security-cybersecurity': {
    segments: ['Security operations teams', 'Risk and assurance teams', 'Enterprise IT'],
    ai: 'Explore alert summarisation and evidence search within analyst permissions. Detection and remediation decisions remain subject to defined controls.',
    security:
      'Evidence integrity, analyst roles, sensitive findings, tenant isolation and authorized response actions.',
  },
  'real-estate': {
    segments: ['Property operators', 'Brokers and agencies', 'Asset owners'],
    ai: 'Assess document extraction, property search and enquiry routing while preserving source records and human decisions on contracts or eligibility.',
    security:
      'Customer/property access, document permissions, financial records, lease history and accountable approvals.',
  },
  'entertainment-media': {
    segments: ['Streaming and publishing', 'Creators and communities', 'Studios and live experiences'],
    ai: 'Evaluate recommendations, search, metadata enrichment and moderation within content rights, editorial control and audience privacy boundaries.',
    security:
      'Content rights, publishing permissions, subscription entitlements, payment events and personal audience data.',
  },
  'travel-tourism': {
    segments: ['Travel operators', 'Experience marketplaces', 'Reservation and support teams'],
    ai: 'Assess itinerary assistance, supplier-document extraction and support triage, with current availability and commercial terms checked independently.',
    security:
      'Traveller records, booking authority, provider access, payment handling and cancellation/audit history.',
  },
  aviation: {
    segments: ['Airline operations', 'Airport service teams', 'Maintenance and support organizations'],
    ai: 'Explore analysis of operational records and maintenance documentation within explicitly validated support workflows.',
    security:
      'Role and operational authority, record traceability, integration assurance and domain-specialist review of safety-related functions.',
  },
  'government-public-sector': {
    segments: ['Public service departments', 'Citizen-facing platforms', 'Administrative teams'],
    ai: 'Evaluate document routing and citizen information search with source grounding, accessible alternatives and review of consequential decisions.',
    security:
      'Citizen-data access, public/private information boundaries, records retention, approval authority and procurement requirements.',
  },
  manufacturing: {
    segments: ['Factory operations', 'Production planning', 'Quality and maintenance teams'],
    ai: 'Assess visual inspection, anomaly analysis and demand/maintenance prediction with equipment-specific validation and operator oversight.',
    security:
      'OT/IT boundaries, production authority, equipment access, traceability and safe commissioning responsibilities.',
  },
  'healthcare-life-sciences': {
    segments: ['Care providers', 'Patient engagement teams', 'Health operations and device ecosystems'],
    ai: 'Assess administrative document support, scheduling assistance and operational analytics with permitted records and qualified human review. Clinical decision functionality needs separate domain assurance.',
    security:
      'Patient and clinician access, consent, health-record privacy, HL7/FHIR interface scope and clinical/security specialist review.',
  },
  'finance-accounting': {
    segments: ['Finance departments', 'Accounting practices', 'Operational finance teams'],
    ai: 'Evaluate invoice extraction, reconciliation suggestions and exception classification against source evidence and approved financial review.',
    security:
      'Financial roles, segregation of duties, approval limits, immutable audit history and source-to-report reconciliation.',
  },
  'banking-fintech': {
    segments: [
      'Banking operations',
      'Payment and lending platforms',
      'Trading and financial-service providers',
    ],
    ai: 'Assess fraud signals, document assistance and risk-review workflows with measurable errors, traceable evidence and appropriate decision authority.',
    security:
      'KYC/AML workflow ownership, transaction integrity, financial access, payment scope and applicable compliance requirements reviewed by domain specialists.',
  },
  'retail-e-commerce': {
    segments: ['Retail stores', 'Online commerce', 'Omnichannel operators'],
    ai: 'Evaluate recommendations, demand analysis and support assistance with controlled customer data, stock reconciliation and human handling of exceptions.',
    security:
      'Customer accounts, payment-provider boundaries, order/refund authority, pricing changes and inventory integrity.',
  },
  'logistics-supply-chain': {
    segments: ['Transport operators', 'Warehouses', 'Supply-chain coordination teams'],
    ai: 'Assess route suggestions, delay analysis and document extraction against operational constraints and a dispatcher review path.',
    security:
      'Partner access, shipment/customer records, vehicle telemetry, stock reconciliation and proof-of-delivery traceability.',
  },
  'automotive-mobility': {
    segments: ['Fleet operators', 'Mobility services', 'Automotive manufacturing and dealers'],
    ai: 'Evaluate telemetry analysis, maintenance insights and operational forecasting within the validated vehicle/system scope.',
    security:
      'Vehicle and driver data, command permissions, partner access, OTA boundaries and safety-related responsibilities.',
  },
  'energy-ev-mobility': {
    segments: ['Energy operators', 'EV fleets and charging', 'Asset maintenance teams'],
    ai: 'Assess usage forecasting, charging recommendations and asset-anomaly analysis against physical operating limits and operator review.',
    security:
      'Infrastructure identities, charging/payment integrity, operational commands, asset telemetry and specialist assurance.',
  },
  'esg-sustainability': {
    segments: ['Sustainability teams', 'Reporting organizations', 'Supplier networks'],
    ai: 'Assess assisted document extraction and evidence classification while retaining source provenance and reviewed reporting assumptions.',
    security:
      'Methodology/version history, supplier access, evidence lineage, approval responsibilities and report integrity.',
  },
  'legal-compliance-tech': {
    segments: ['Legal departments', 'Compliance teams', 'Contract and risk operations'],
    ai: 'Explore permission-aware legal knowledge search and document assistance with source references and qualified professional review.',
    security:
      'Confidential documents, privilege/access boundaries, obligation ownership, source provenance and retention requirements.',
  },
  'hr-workforce-management': {
    segments: ['People operations', 'Recruiting teams', 'Workforce scheduling'],
    ai: 'Assess administrative assistance and workforce reporting with employee privacy, documented evaluation and human control of employment decisions.',
    security:
      'Employee and payroll access, consent, role separation, sensitive fields and traceable changes.',
  },
  'events-ticketing': {
    segments: ['Event organizers', 'Venue teams', 'Ticketing and registration operators'],
    ai: 'Explore attendee-support triage, event search and operational summaries without replacing ticket/seat authority or organizer decisions.',
    security:
      'Ticket ownership, QR replay prevention, payment/refund state, organizer access and attendee privacy.',
  },
  'marketplace-subscription-platforms': {
    segments: ['Multi-sided marketplaces', 'Consultation platforms', 'Subscription businesses'],
    ai: 'Assess search, matching assistance and support workflows within provider permissions, moderation and commercial rules.',
    security:
      'Participant roles, provider onboarding, payment/commission records, subscription access and dispute traceability.',
  },
  'restaurants-food-tech': {
    segments: ['Restaurant operators', 'Delivery platforms', 'Food-service businesses'],
    ai: 'Evaluate demand summaries, support triage and menu search while preserving kitchen capacity, inventory and order accuracy.',
    security:
      'Customer/delivery access, payments, pricing changes, kitchen workflow authority and food-operation data boundaries.',
  },
  'agriculture-agritech': {
    segments: ['Farm operators', 'Agricultural service providers', 'Food and crop supply chains'],
    ai: 'Assess crop-image analysis, resource forecasts and operational reporting against local conditions, representative data and specialist review.',
    security:
      'Farm and supplier access, sensor integrity, geospatial records, equipment commands and data ownership.',
  },
};
type Pattern = { test: RegExp; summary: string; problem: string; features: string[]; service: ServiceSlug };
const pattern = (
  test: RegExp,
  summary: string,
  problem: string,
  features: string,
  service: ServiceSlug,
): Pattern => ({ test, summary, problem, features: features.split('|'), service });
const patterns: Pattern[] = [
  pattern(
    /telemedicine|mental health/i,
    'Coordinate remote appointments, authorized care-team access and patient communication.',
    'Remote interactions need clear session, consent and follow-up states.',
    'Appointment and session workflows|Patient/provider roles|Consent and follow-up records',
    'mobile-application-development',
  ),
  pattern(
    /ehr|emr|medical device/i,
    'Connect approved health records or device interfaces to a defined clinical or operational workflow.',
    'Interoperability and data meaning must be validated with the relevant domain owners.',
    'Structured records and identifiers|Interface mapping and validation|Authorized access and audit history',
    'api-development-system-integration',
  ),
  pattern(
    /healthcare|patient|hospital/i,
    'Connect care operations, scheduling and controlled records around the people providing the service.',
    'Disconnected operational records create repeated entry and unclear handoffs.',
    'Care-team and patient roles|Scheduling and task ownership|Controlled operational reporting',
    'enterprise-product-development',
  ),
  pattern(
    /cryptocurrency/i,
    'Scope digital-asset workflows with explicit custody, key-management, transaction and regulatory boundaries.',
    'Asset movement and key custody introduce requirements that cannot be inferred from a standard wallet interface.',
    'Custody and key-management model|Transaction and reconciliation states|Risk, access and specialist review',
    'cybersecurity-digital-trust',
  ),
  pattern(
    /trading|investment/i,
    'Model investment or trading operations with controlled market-data, order and reporting interfaces.',
    'Financial actions require traceability, reconciliation and accountable decision authority.',
    'Account and permission models|Order/position state and reconciliation|Data-provider and reporting integration',
    'enterprise-product-development',
  ),
  pattern(
    /lending|insurance/i,
    'Coordinate applications, evidence, decision reviews and the records required for a financial product.',
    'Application and approval states must remain explainable across systems and teams.',
    'Application and document workflows|Review/approval authority|Lifecycle and audit reporting',
    'enterprise-product-development',
  ),
  pattern(
    /payment|wallet|fintech|banking/i,
    'Connect customer onboarding and financial workflows to secure transaction and reconciliation services.',
    'Retries, provider failures and state changes must not create inconsistent financial records.',
    'Onboarding and access states|Payment/transaction lifecycle|Reconciliation and operational review',
    'api-development-system-integration',
  ),
  pattern(
    /lms|learning management|e.learning|virtual classroom|education ai/i,
    'Connect course access, learning sessions and instructor/learner workflows.',
    'Learning and administration need a consistent view of enrolment, progress and support.',
    'Courses, cohorts and learner roles|Content/session access|Progress and teaching workflows',
    'web-application-development',
  ),
  pattern(
    /school|student|assessment/i,
    'Organize learner records and institutional decisions through traceable workflows.',
    'Admissions, assessment and roster changes need controlled records and clear ownership.',
    'Student and staff access|Record/assessment workflows|Institution reporting',
    'enterprise-product-development',
  ),
  pattern(
    /ott|streaming|video|media management|content management/i,
    'Connect content ingestion, metadata, rights, publishing and audience delivery.',
    'A media catalogue needs editorial control and reliable access across different devices.',
    'Content/rights metadata|Publishing and playback integration|Audience entitlements and operations',
    'web-application-development',
  ),
  pattern(
    /recommendation|audience|fan engagement|social media|digital engagement/i,
    'Build audience discovery and interaction around content rules, permissions and measurable use.',
    'Engagement features need moderation, privacy and an understandable connection to the service.',
    'Profiles and discovery|Moderation and interaction states|Engagement and operational analytics',
    'data-analytics-intelligence',
  ),
  pattern(
    /gam(?:e|ing)|tournament|sports management/i,
    'Coordinate participant identity, competition rules and operational oversight.',
    'Live activity and participant records must stay consistent when an event changes state.',
    'Participant and organizer roles|Fixtures, sessions and rule state|Moderation and operational reports',
    'software-engineering',
  ),
  pattern(
    /production|manufacturing|factory|execution systems|quality management systems|industrial iot/i,
    'Connect production records and equipment signals to operational decisions.',
    'Planning, shop-floor activity and enterprise records need clear ownership and reliable integration.',
    'Production and equipment visibility|Quality/exception workflows|ERP/MES and telemetry interfaces',
    'industrial-iot-industry-4-0',
  ),
  pattern(
    /digital twin|predictive maintenance|remote vehicle diagnostics|asset monitoring|aircraft health/i,
    'Use an explicit asset model and operational signals to support engineering or maintenance review.',
    'An alert or model output needs validation against the physical operating environment.',
    'Asset and sensor records|Model/condition monitoring|Maintenance and operator review',
    'digital-twins-simulation',
  ),
  pattern(
    /logistics|transportation|route|fleet|vehicle tracking|shipment/i,
    'Connect movements, vehicle/asset state and dispatcher decisions in an operational view.',
    'Tracking must explain exceptions and the latest trustworthy state, not only display a map.',
    'Fleet/shipment state|Location and route interfaces|Dispatch and exception reporting',
    'enterprise-product-development',
  ),
  pattern(
    /warehouse|inventory|supply chain|order management/i,
    'Coordinate stock, orders and partner handoffs through reconciled records.',
    'Movement and fulfillment events can arrive late or conflict across systems.',
    'Stock/order state|Partner and system integration|Reconciliation and exception handling',
    'erp-crm-solutions',
  ),
  pattern(
    /ecommerce|ecommerce|marketplace|omnichannel|retail pos|online ordering|food delivery/i,
    'Connect the customer transaction to participant roles, stock, fulfillment and support.',
    'The visible purchase or booking journey must agree with the operational records behind it.',
    'Catalogue and participant access|Transaction and fulfillment states|Payment/partner integration',
    'saas-platform-engineering',
  ),
  pattern(
    /subscription|creator|revenue|commission/i,
    'Keep commercial access, billing events and revenue records aligned.',
    'Billing retries or changing subscriptions must not silently grant or revoke the wrong access.',
    'Plans and entitlements|Billing and commission states|Reconciliation and support workflows',
    'saas-platform-engineering',
  ),
  pattern(
    /onboarding|recruitment|hrms|payroll|workforce/i,
    'Connect people records, access, schedules and responsible approvals.',
    'Employee or applicant information needs controlled handling across teams and tools.',
    'Role-based people records|Scheduling and approvals|Reporting and audit history',
    'enterprise-product-development',
  ),
  pattern(
    /ticket|seat|qr|registration|organizer|event partner/i,
    'Connect event discovery, registration and venue operations to an authoritative ticket state.',
    'A payment, duplicate scan or changed seat must be handled consistently at the point of entry.',
    'Event and attendee records|Ticket/seat/QR validation|Organizer and attendance reporting',
    'web-application-development',
  ),
  pattern(
    /property|lease|real estate|transaction management/i,
    'Organize property, customer and asset information from initial enquiry to ongoing operations.',
    'Property availability and commercial records must agree across broker and operations tools.',
    'Property and unit registers|Enquiry and transaction workflows|Document and portfolio reporting',
    'enterprise-product-development',
  ),
  pattern(
    /travel|reservation|booking|itinerary/i,
    'Coordinate availability, reservation, confirmation and support across provider systems.',
    'External availability and cancellation rules need explicit states and recovery paths.',
    'Provider and availability interfaces|Reservation and cancellation state|Traveller and operational records',
    'api-development-system-integration',
  ),
  pattern(
    /flight operations|airline|aircraft maintenance/i,
    'Connect operational records and scheduling to reviewed aviation support workflows.',
    'Aviation interfaces need precise authority, traceability and domain assurance.',
    'Operational and resource records|Scheduling and maintenance interfaces|Audit and specialist validation',
    'enterprise-product-development',
  ),
  pattern(
    /energy|charging|battery|grid|renewable|oil and gas|automotive|connected vehicle/i,
    'Connect asset usage and operational signals to reviewed energy or mobility workflows.',
    'Physical limits, device connectivity and business state must be handled together.',
    'Asset/device identity|Telemetry and operational interfaces|Usage and exception reporting',
    'industrial-iot-industry-4-0',
  ),
  pattern(
    /farm|precision agriculture|agritech|agricultural/i,
    'Connect farm records, measurements and local operating decisions.',
    'Agricultural workflows need to account for variable conditions and the quality of field information.',
    'Farm/resource records|Sensor and geospatial interfaces|Operational and specialist review',
    'industrial-iot-industry-4-0',
  ),
  pattern(
    /restaurant|kitchen/i,
    'Connect customer orders to kitchen capacity, inventory and service operations.',
    'An accepted order must remain actionable for the people preparing and fulfilling it.',
    'Order and preparation state|Menu/inventory integration|Service and exception reporting',
    'enterprise-product-development',
  ),
  pattern(
    /crm|customer loyalty/i,
    'Connect customer context to accountable follow-up, service and engagement.',
    'Teams need a consistent customer record and a clear next action.',
    'Customer and activity records|Routing and follow-up|Access and relationship reporting',
    'erp-crm-solutions',
  ),
  pattern(
    /citizen|governance|public service|workflow automation/i,
    'Coordinate service requests, documents and approvals around clear public-service responsibilities.',
    'A request must move through accountable states while preserving accessible citizen interactions.',
    'Request and case states|Role/approval workflows|Document and status transparency',
    'enterprise-product-development',
  ),
  pattern(
    /contract|legal document|regulatory|compliance case|obligation|legal knowledge/i,
    'Connect controlled documents and obligations to a traceable professional review workflow.',
    'Document automation must preserve context, access and the authority of the final decision-maker.',
    'Document and obligation records|Review/approval workflow|Version and evidence history',
    'enterprise-solutions',
  ),
  pattern(
    /security|incident|identity|vulnerability|risk and controls/i,
    'Connect security evidence, case ownership and review actions across operational tools.',
    'Findings and alerts need accountable investigation and a reliable record of remediation.',
    'Assets and case states|Evidence and access controls|Remediation and reporting',
    'cybersecurity-digital-trust',
  ),
  pattern(
    /esg|carbon|sustainability|supplier|evidence and audit/i,
    'Collect source-backed measures and reporting evidence with clear ownership and methodology.',
    'A report needs traceable inputs, versioned assumptions and a controlled approval process.',
    'Source and methodology records|Contributor/reviewer access|Evidence lineage and reporting',
    'data-transformation',
  ),
  pattern(
    /reconciliation|accounting|expense|invoice|audit and reporting|cash flow/i,
    'Connect financial inputs to reviewable records, exceptions and reconciled reports.',
    'Numbers must remain explainable from source document to operational or financial output.',
    'Record and approval workflows|Source-to-report reconciliation|Exception and audit records',
    'erp-crm-solutions',
  ),
  pattern(
    /analytics/i,
    'Turn domain records into shared measures and decision-focused reporting.',
    'Reports need common definitions, trustworthy data and a clear operational use.',
    'Metric and source ownership|Role-based dashboards|Refresh and reconciliation checks',
    'data-analytics-intelligence',
  ),
];
export function getIndustryContext(slug: string) {
  return contexts[slug];
}
export function getIndustrySolutions(industry: Industry) {
  const labels = (names as Record<string, string[]>)[industry.slug]?.length
    ? (names as Record<string, string[]>)[industry.slug]
    : additional[industry.slug];
  if (!labels?.length) throw new Error(`Missing industry solutions: ${industry.slug}`);
  return labels.map((name) => {
    const entry = patterns.find((p) => p.test.test(name));
    if (!entry) throw new Error(`Missing solution description: ${name}`);
    return {
      name,
      summary: entry.summary,
      problem: entry.problem,
      features: entry.features,
      service: entry.service,
      stack: industry.stack.slice(0, 4),
    };
  });
}
