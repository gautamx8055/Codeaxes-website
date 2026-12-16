import type { ServiceSlug } from '../types';

type IndustryProfile = {
  problem: string;
  workflows: { title: string; body: string }[];
  integrations: string[];
  features: string[];
  stack: string[];
  services: ServiceSlug[];
};

// Proposed application patterns, not claims of completed client engagements.
export const industryProfiles: Record<string, IndustryProfile> = {
  education: {
    problem: 'Learner records, teaching tools, and assessment data often live in separate systems. Staff need a reliable view of each learner without repeatedly reconciling spreadsheets.',
    workflows: [
      { title: 'Learning and assessment platforms', body: 'Connect enrolment, course access, classroom sessions, assignments, and assessment review. Give learners, instructors, and administrators different permissions and clear progress views.' },
      { title: 'Institution operations', body: 'Link admissions, student records, scheduling, and reporting. Reconcile roster changes with existing learning systems and preserve a history of record updates.' },
    ],
    integrations: ['Learning management systems', 'Student information systems', 'Video classrooms', 'Identity providers'],
    features: ['Learner and instructor roles', 'Course and cohort management', 'Assessment workflows', 'Progress dashboards', 'Accessible mobile experiences'],
    stack: ['React.js', 'Next.js', 'Flutter', 'Node.js', 'PostgreSQL', 'AWS'],
    services: ['web-application-development', 'mobile-application-development', 'data-analytics-intelligence', 'api-development-system-integration'],
  },
  'games-sports': {
    problem: 'Gaming and sports experiences must coordinate live activity, participant identity, content, and operational oversight while demand changes rapidly around events.',
    workflows: [
      { title: 'Gaming platform operations', body: 'Connect player identity, sessions, tournament rules, moderation, and operational reporting. Separate real-time game services from account and administration workloads.' },
      { title: 'Sports and fan experiences', body: 'Bring fixtures, registration, athlete records, live updates, and fan interactions into coordinated workflows with tools for organisers and content teams.' },
    ],
    integrations: ['Game services', 'Streaming providers', 'Sports data feeds', 'Payment providers'],
    features: ['Participant profiles', 'Tournament and fixture management', 'Live event updates', 'Moderation tools', 'Engagement analytics'],
    stack: ['Unity', 'C#', 'Flutter', 'Node.js', 'Redis', 'AWS'],
    services: ['mobile-application-development', 'saas-platform-engineering', 'software-engineering', 'data-analytics-intelligence'],
  },
  'it-security-cybersecurity': {
    problem: 'Security teams need to turn signals from many tools into accountable decisions. Unclear asset ownership and disconnected incident records slow investigation and remediation.',
    workflows: [
      { title: 'Security operations workflows', body: 'Consolidate findings, prioritise investigation, assign owners, and track remediation. Preserve evidence and analyst actions rather than replacing human review with unsupported automated conclusions.' },
      { title: 'Risk and controls platforms', body: 'Organise assets, risks, control evidence, access reviews, and exceptions in one traceable workflow. Reporting supports the organisation’s chosen assurance process.' },
    ],
    integrations: ['SIEM tools', 'Identity and access platforms', 'Vulnerability scanners', 'Ticketing systems'],
    features: ['Asset ownership', 'Incident case management', 'Evidence collection', 'Remediation tracking', 'Role-based reporting'],
    stack: ['Python', 'TypeScript', 'PostgreSQL', 'OpenSearch', 'Docker', 'Kubernetes'],
    services: ['cybersecurity-digital-trust', 'api-development-system-integration', 'data-analytics-intelligence', 'cloud-engineering'],
  },
  'real-estate': {
    problem: 'Property, customer, lease, and maintenance information is commonly spread across broker tools and finance systems. Teams need a consistent record from enquiry through ongoing operations.',
    workflows: [
      { title: 'Property and leasing operations', body: 'Model properties, units, availability, documents, lease milestones, and service requests. Route approvals and reminders to the people responsible for each asset.' },
      { title: 'Broker and customer management', body: 'Connect enquiry capture, lead assignment, site visits, offers, and follow-up. Keep customer communication and property status aligned with CRM records.' },
    ],
    integrations: ['CRM platforms', 'Accounting systems', 'Document signing', 'Property data feeds'],
    features: ['Property and unit registers', 'Broker lead routing', 'Lease milestones', 'Maintenance requests', 'Portfolio reporting'],
    stack: ['React.js', 'Next.js', 'Node.js', 'PostgreSQL', 'Flutter', 'AWS'],
    services: ['erp-crm-solutions', 'web-application-development', 'mobile-application-development', 'data-analytics-intelligence'],
  },
  'entertainment-media': {
    problem: 'Media businesses must coordinate content rights, publishing, audience access, and revenue across devices. Editorial teams need control without an engineering ticket for every release.',
    workflows: [
      { title: 'Video, audio, and publishing platforms', body: 'Connect ingestion, review, metadata, rights, scheduling, distribution, and playback. Support operator workflows alongside the audience-facing catalogue and subscription journey.' },
      { title: 'Creator and audience operations', body: 'Build creator onboarding, content moderation, community features, and audience reporting. Tie monetisation and access rules to explicit content and account records.' },
    ],
    integrations: ['Content management systems', 'Media transcoding and CDN services', 'Payment and subscription tools', 'Audience analytics'],
    features: ['Content and rights metadata', 'Search and recommendations', 'Playback and watchlists', 'Subscription access', 'Editorial publishing controls'],
    stack: ['Next.js', 'React.js', 'Flutter', 'Node.js', 'PostgreSQL', 'AWS'],
    services: ['web-application-development', 'mobile-application-development', 'saas-platform-engineering', 'data-analytics-intelligence'],
  },
  'travel-tourism': {
    problem: 'Availability, booking, supplier, and traveller records change across many external systems. A usable travel platform must handle failed confirmations, cancellations, and reconciliation as well as successful bookings.',
    workflows: [
      { title: 'Booking and experience platforms', body: 'Connect search, availability, reservation, payment, and confirmation. Model supplier exceptions and cancellation rules so support teams can follow each booking’s state.' },
      { title: 'Travel business operations', body: 'Coordinate itineraries, supplier communications, vouchers, settlement, and reporting. Give operators an actionable view of changes rather than a collection of disconnected notifications.' },
    ],
    integrations: ['Reservation and supplier APIs', 'Payment providers', 'Maps and itinerary services', 'CRM platforms'],
    features: ['Availability search', 'Booking state and confirmations', 'Itinerary management', 'Cancellation workflows', 'Supplier reconciliation'],
    stack: ['Next.js', 'Flutter', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
    services: ['api-development-system-integration', 'web-application-development', 'mobile-application-development', 'enterprise-product-development'],
  },
  aviation: {
    problem: 'Aviation operations involve tightly coordinated schedules, documents, maintenance records, and passenger communications. Changes must be visible to the appropriate teams with clear ownership.',
    workflows: [
      { title: 'Operational planning and documentation', body: 'Coordinate schedules, crew availability, document review, and task handoffs in supporting business systems. Changes and exceptions retain an auditable operational history.' },
      { title: 'Passenger and service platforms', body: 'Connect service requests, travel updates, customer communications, and operational reporting to approved operator data feeds and existing reservation tools.' },
    ],
    integrations: ['Operator-approved data feeds', 'Reservation systems', 'Workforce scheduling', 'Document repositories'],
    features: ['Scheduling workspaces', 'Document control', 'Exception routing', 'Passenger communications', 'Operational dashboards'],
    stack: ['React.js', 'Java', 'PostgreSQL', 'Apache Kafka', 'Azure'],
    services: ['enterprise-product-development', 'api-development-system-integration', 'data-analytics-intelligence', 'quality-engineering'],
  },
  'government-public-sector': {
    problem: 'Public services often span departments, document-heavy processes, and legacy systems. Citizens need clear status information while staff need controlled access and accountable case handling.',
    workflows: [
      { title: 'Citizen service delivery', body: 'Design accessible application, document submission, review, appointment, and notification journeys. Make case status and required next actions understandable to citizens.' },
      { title: 'Department operations', body: 'Connect staff work queues, approvals, records, and inter-department exchanges. Permission boundaries, retention requirements, and review trails are agreed during discovery.' },
    ],
    integrations: ['Identity providers', 'Government-approved registries', 'Document management', 'Notification gateways'],
    features: ['Accessible citizen portals', 'Case tracking', 'Document workflows', 'Approval routing', 'Department reporting'],
    stack: ['Angular', 'Java', 'PostgreSQL', 'Docker', 'Kubernetes'],
    services: ['digital-transformation', 'web-application-development', 'cybersecurity-digital-trust', 'api-development-system-integration'],
  },
  manufacturing: {
    problem: 'Production, inventory, quality, and maintenance records are often separated between shop-floor tools and enterprise planning systems. Operational decisions need consistent asset and order data.',
    workflows: [
      { title: 'Production and quality operations', body: 'Connect production orders, operator tasks, inspections, non-conformances, and shift handovers. Give supervisors clear exceptions and planners a reconciled view of work in progress.' },
      { title: 'Connected assets and maintenance', body: 'Collect equipment signals, associate them with assets and operating context, and route maintenance work. Validate sensor data before using it in operational decisions.' },
    ],
    integrations: ['ERP and MES systems', 'OPC UA and MQTT gateways', 'Warehouse systems', 'Maintenance platforms'],
    features: ['Digital work orders', 'Inspection records', 'Asset telemetry', 'Inventory visibility', 'Shift and production dashboards'],
    stack: ['React.js', 'Python', 'Java', 'PostgreSQL', 'MQTT', 'Azure'],
    services: ['industrial-iot-industry-4-0', 'enterprise-solutions', 'data-analytics-intelligence', 'api-development-system-integration'],
  },
  'healthcare-life-sciences': {
    problem: 'Care and research teams work across scheduling, records, laboratory systems, and operational tools. Patient-related workflows require clear access boundaries, reliable integrations, and careful handling of sensitive data.',
    workflows: [
      { title: 'Care and clinic operations', body: 'Coordinate appointments, staff work queues, patient communications, and operational reporting. Access, consent, and audit requirements are defined with the organisation’s clinical and compliance owners.' },
      { title: 'Interoperability and research workflows', body: 'Connect approved clinical, laboratory, and research systems through documented interfaces. Reconciliation and exception handling preserve data provenance across system boundaries.' },
    ],
    integrations: ['FHIR and HL7 interfaces where supported', 'EHR and clinic systems', 'Laboratory systems', 'Identity providers'],
    features: ['Scheduling and work queues', 'Role-based access', 'Consent records', 'Integration exception handling', 'Operational reporting'],
    stack: ['React.js', 'Flutter', 'Python', 'PostgreSQL', 'AWS'],
    services: ['enterprise-product-development', 'api-development-system-integration', 'cybersecurity-digital-trust', 'mobile-application-development'],
  },
  'finance-accounting': {
    problem: 'Finance teams need to reconcile transactions, supporting documents, approvals, and reporting periods across multiple operational sources. Spreadsheet handoffs make exceptions and ownership difficult to track.',
    workflows: [
      { title: 'Reconciliation and close operations', body: 'Import source records, apply matching rules, route exceptions, and preserve review evidence. Keep adjustments and approvals traceable to their original records.' },
      { title: 'Expenses and reporting', body: 'Connect claims, documents, approval limits, payment state, and reporting. Separate operational permissions from final approval and export responsibilities.' },
    ],
    integrations: ['Accounting and ERP systems', 'Bank statement feeds', 'Expense platforms', 'Document repositories'],
    features: ['Matching and exception queues', 'Approval controls', 'Supporting evidence', 'Period reporting', 'Audit history'],
    stack: ['React.js', 'Python', 'Java', 'PostgreSQL', 'Power BI'],
    services: ['erp-crm-solutions', 'enterprise-solutions', 'data-analytics-intelligence', 'api-development-system-integration'],
  },
  'banking-fintech': {
    problem: 'Financial products must coordinate onboarding, identity checks, transactions, risk decisions, and customer support. Each decision needs a traceable record and a clear failure path.',
    workflows: [
      { title: 'Customer onboarding and operations', body: 'Coordinate application capture, document checks, verification-provider responses, review queues, and customer communications. Keep decision records available to authorised operations staff.' },
      { title: 'Transaction and financial platforms', body: 'Connect payment instructions, account records, reconciliation, and reporting. Design idempotency and exception handling with the relevant regulated providers and compliance owners.' },
    ],
    integrations: ['Payment and banking APIs', 'Identity verification providers', 'Core financial systems', 'Risk and reporting tools'],
    features: ['Application state tracking', 'Verification review', 'Transaction history', 'Reconciliation queues', 'Controlled operational access'],
    stack: ['React.js', 'Java', 'PostgreSQL', 'Apache Kafka', 'Redis'],
    services: ['enterprise-product-development', 'api-development-system-integration', 'cybersecurity-digital-trust', 'quality-engineering'],
  },
  'retail-e-commerce': {
    problem: 'Retailers need catalogues, orders, inventory, promotions, and fulfilment to remain consistent across channels. Customers and store teams experience the gaps when those systems disagree.',
    workflows: [
      { title: 'Commerce and order journeys', body: 'Connect product discovery, pricing, checkout, fulfilment, returns, and support. Model inventory reservations and order state consistently across digital and physical channels.' },
      { title: 'Retail operations and insight', body: 'Reconcile product, stock, customer, and sales information from existing systems. Give merchandising and operations teams usable views of exceptions and performance.' },
    ],
    integrations: ['Commerce platforms', 'POS and ERP systems', 'Warehouse services', 'Payment and shipping providers'],
    features: ['Product and catalogue management', 'Inventory availability', 'Order tracking', 'Returns workflows', 'Customer and sales reporting'],
    stack: ['Next.js', 'React.js', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
    services: ['web-application-development', 'api-development-system-integration', 'data-analytics-intelligence', 'mobile-application-development'],
  },
  'logistics-supply-chain': {
    problem: 'Shipments, warehouse activity, vehicle records, and partner updates arrive from different systems and at different times. Teams need actionable exceptions rather than more status dashboards.',
    workflows: [
      { title: 'Shipment and fleet visibility', body: 'Connect orders, dispatch, location signals, delivery events, and proof of delivery. Support field updates with offline capture and explicit synchronisation rules where required.' },
      { title: 'Warehouse and partner coordination', body: 'Model receiving, stock movements, picking, dispatch, and partner handoffs. Reconcile event histories and route mismatches to accountable operations staff.' },
    ],
    integrations: ['TMS and WMS platforms', 'Vehicle telemetry', 'Carrier APIs', 'ERP systems'],
    features: ['Shipment event timelines', 'Dispatch workspaces', 'Proof of delivery', 'Warehouse task flows', 'Exception alerts'],
    stack: ['React.js', 'Flutter', 'Node.js', 'PostgreSQL', 'Apache Kafka'],
    services: ['enterprise-product-development', 'mobile-application-development', 'api-development-system-integration', 'data-analytics-intelligence'],
  },
  'automotive-mobility': {
    problem: 'Mobility businesses must connect vehicles, field operations, dealers, customers, and enterprise records. Device data is useful only when reconciled with the operating workflow around each vehicle.',
    workflows: [
      { title: 'Connected vehicle operations', body: 'Associate approved telemetry feeds with vehicles, trips, maintenance activity, and operational events. Surface missing or inconsistent data before it drives billing or planning.' },
      { title: 'Dealer and mobility platforms', body: 'Coordinate sales and service journeys, vehicle records, appointments, customer interactions, and back-office reporting through integrations with existing business systems.' },
    ],
    integrations: ['Vehicle data providers', 'Dealer management systems', 'ERP and CRM systems', 'Maps and routing services'],
    features: ['Vehicle and asset registers', 'Trip and event histories', 'Maintenance workflows', 'Dealer service tools', 'Mobility reporting'],
    stack: ['React.js', 'Java', 'Python', 'PostgreSQL', 'MQTT'],
    services: ['industrial-iot-industry-4-0', 'api-development-system-integration', 'embedded-systems-firmware-engineering', 'enterprise-solutions'],
  },
  'energy-ev-mobility': {
    problem: 'Energy and EV operations connect charging, vehicle, meter, tariff, maintenance, and billing information. Operators need trustworthy records across equipment and business systems.',
    workflows: [
      { title: 'EV fleet and charging operations', body: 'Bring charging events, vehicle usage, field records, exceptions, and maintenance into a common operational view. Reconcile equipment data before preparing billing or utilisation reports.' },
      { title: 'Energy data and reporting', body: 'Ingest meter and operational data with source identification, quality checks, and review workflows. Keep reporting assumptions and data provenance visible to responsible teams.' },
    ],
    integrations: ['Charging management systems', 'Vehicle telemetry', 'Meter gateways', 'Billing and ERP systems'],
    features: ['Charging event records', 'Fleet utilisation views', 'Energy data reconciliation', 'Maintenance queues', 'Operational reporting'],
    stack: ['React.js', 'Java', 'Python', 'PostgreSQL', 'MQTT', 'AWS'],
    services: ['industrial-iot-industry-4-0', 'enterprise-solutions', 'data-analytics-intelligence', 'api-development-system-integration'],
  },
  'esg-sustainability': {
    problem: 'Sustainability reporting depends on evidence from many teams and suppliers. Inconsistent definitions, missing source records, and opaque calculation changes make review difficult.',
    workflows: [
      { title: 'ESG data collection and evidence', body: 'Assign data owners, collect structured submissions, attach evidence, and route review. Preserve reporting-period versions and a history of corrections.' },
      { title: 'Calculation and disclosure workspaces', body: 'Implement the calculation methods selected by the organisation’s specialists, record factors and assumptions, and connect reviewed outputs to reporting templates.' },
    ],
    integrations: ['ERP and procurement systems', 'Energy and utility data', 'Supplier portals', 'Reporting tools'],
    features: ['Data-owner assignments', 'Evidence repositories', 'Calculation versioning', 'Review and approval flows', 'Disclosure dashboards'],
    stack: ['React.js', 'Python', 'PostgreSQL', 'dbt', 'Power BI'],
    services: ['data-transformation', 'data-analytics-intelligence', 'enterprise-product-development', 'api-development-system-integration'],
  },
  'legal-compliance-tech': {
    problem: 'Legal and compliance work involves documents, obligations, approvals, and deadlines distributed across teams. A controlled history matters as much as the final document.',
    workflows: [
      { title: 'Contract lifecycle systems', body: 'Coordinate intake, document drafting, version review, approval, signature, and renewal. Keep permissions and the history of contractual changes explicit.' },
      { title: 'Compliance operations', body: 'Connect obligations, evidence requests, controls, exceptions, and review calendars. Responsible specialists define the applicable rules and approve the interpretation.' },
    ],
    integrations: ['Document repositories', 'Electronic signature providers', 'CRM platforms', 'Identity systems'],
    features: ['Document version control', 'Approval routing', 'Obligation calendars', 'Evidence tracking', 'Access and activity records'],
    stack: ['Next.js', 'Node.js', 'Python', 'PostgreSQL', 'AWS'],
    services: ['enterprise-product-development', 'agentic-ai-ai-automation', 'api-development-system-integration', 'cybersecurity-digital-trust'],
  },
  'hr-workforce-management': {
    problem: 'Employee records, onboarding tasks, scheduling, payroll inputs, and reporting frequently move through disconnected tools. Staff need clear responsibilities and appropriate access to personal data.',
    workflows: [
      { title: 'Employee lifecycle platforms', body: 'Connect recruitment handoff, onboarding, employee records, document collection, approvals, and exit processes. Apply access rules for managers, HR, payroll, and employees.' },
      { title: 'Workforce planning and operations', body: 'Coordinate rosters, attendance, leave, assignments, and payroll exports. Keep exception handling and approval history available to authorised teams.' },
    ],
    integrations: ['HRIS and payroll platforms', 'Identity providers', 'Attendance systems', 'Document signing'],
    features: ['Employee self-service', 'Onboarding checklists', 'Scheduling and attendance', 'Leave approvals', 'Workforce reporting'],
    stack: ['React.js', 'Flutter', 'Node.js', 'PostgreSQL', 'Azure'],
    services: ['enterprise-product-development', 'erp-crm-solutions', 'mobile-application-development', 'api-development-system-integration'],
  },
  'events-ticketing': {
    problem: 'Event platforms must coordinate inventory, orders, entry, organisers, and attendee communication. Peak demand and check-in conditions make exception handling a first-class requirement.',
    workflows: [
      { title: 'Discovery, booking, and ticket operations', body: 'Connect event listings, availability, reservations, checkout, ticket delivery, and cancellation. Keep seat and capacity state consistent as orders change.' },
      { title: 'Venue entry and organiser tools', body: 'Build check-in, QR validation, access decisions, and event reporting. Define offline behaviour and duplicate-entry handling before field rollout.' },
    ],
    integrations: ['Payment providers', 'Messaging services', 'Venue systems', 'Streaming platforms'],
    features: ['Seat and capacity management', 'Ticket delivery', 'QR validation', 'Organiser workspaces', 'Attendance analytics'],
    stack: ['Next.js', 'Flutter', 'Node.js', 'PostgreSQL', 'Redis'],
    services: ['web-application-development', 'mobile-application-development', 'saas-platform-engineering', 'quality-engineering'],
  },
  'marketplace-subscription-platforms': {
    problem: 'Multi-sided products need a consistent model for participants, access, services, payments, and disputes. Subscription and marketplace states must remain aligned when external payment events arrive late or out of order.',
    workflows: [
      { title: 'Marketplace operations', body: 'Coordinate provider onboarding, listings, discovery, booking, fulfilment, and issue resolution. Give participants and platform operators appropriate tools and permissions.' },
      { title: 'Subscription and revenue platforms', body: 'Connect plans, entitlements, billing events, renewals, cancellations, and reporting. Reconcile provider events and make access changes idempotent.' },
    ],
    integrations: ['Billing and payment providers', 'Identity platforms', 'Notification services', 'CRM systems'],
    features: ['Participant onboarding', 'Listing and booking flows', 'Subscription entitlements', 'Payment event reconciliation', 'Operator administration'],
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
    services: ['saas-platform-engineering', 'web-application-development', 'api-development-system-integration', 'enterprise-product-development'],
  },
  'restaurants-food-tech': {
    problem: 'Food businesses need orders, tables, menus, inventory, and fulfilment to stay consistent across in-house and digital channels. Exceptions need to reach the right team while service is in progress.',
    workflows: [
      { title: 'Ordering and guest experiences', body: 'Connect menus, availability, reservations, orders, payment, and guest communication. Keep channel-specific order state visible to service staff.' },
      { title: 'Kitchen and business operations', body: 'Coordinate kitchen tickets, fulfilment, stock movements, procurement, and reporting. Reconcile orders and inventory with existing POS and finance tools.' },
    ],
    integrations: ['POS systems', 'Delivery partners', 'Payment providers', 'Inventory and accounting tools'],
    features: ['Menu and availability controls', 'Reservations', 'Order status', 'Kitchen workspaces', 'Inventory reporting'],
    stack: ['React.js', 'Flutter', 'Node.js', 'PostgreSQL', 'Redis'],
    services: ['mobile-application-development', 'web-application-development', 'api-development-system-integration', 'data-analytics-intelligence'],
  },
  'agriculture-agritech': {
    problem: 'Agricultural operations bring together field observations, resources, equipment, weather, and supply-chain events. Connectivity and data quality vary, so workflows must remain usable in real field conditions.',
    workflows: [
      { title: 'Farm and field operations', body: 'Record plots, crop activity, resource use, equipment tasks, and field observations. Support mobile collection and define how records synchronise when connectivity returns.' },
      { title: 'Traceability and operational insight', body: 'Connect harvest, storage, procurement, and distribution records to their sources. Combine approved external data with operational records and make assumptions visible in reporting.' },
    ],
    integrations: ['Weather and mapping feeds', 'Sensor gateways', 'Procurement systems', 'Supply-chain platforms'],
    features: ['Field and plot records', 'Mobile data collection', 'Resource tracking', 'Harvest traceability', 'Operational dashboards'],
    stack: ['Flutter', 'React.js', 'Python', 'PostgreSQL', 'MQTT', 'AWS'],
    services: ['mobile-application-development', 'industrial-iot-industry-4-0', 'data-analytics-intelligence', 'api-development-system-integration'],
  },
};
