import type { ServiceSlug } from '../types';

type DeliveryNote = { design: string; useCases: string[]; checks: string[] };

// Implementation considerations to agree in discovery, not promised outcomes.
export const serviceDelivery: Record<ServiceSlug, DeliveryNote> = {
  'artificial-intelligence': {
    design: 'Start with a defined prediction or decision, an accountable data owner, and representative examples. Separate training, evaluation, and production data. Plan feature preparation, model serving, drift monitoring, and a human fallback before connecting predictions to an operational workflow.',
    useCases: ['Demand and capacity forecasting for operations teams.', 'Assisted visual inspection with review queues for uncertain results.'],
    checks: ['Evaluation against a documented baseline', 'Monitoring for data and model drift', 'A tested path for human review'],
  },
  'generative-ai-llm-engineering': {
    design: 'Design retrieval around source ownership and document permissions. Version prompts, retrieval settings, and evaluation datasets together. Validate grounded answers, structured outputs, latency, and cost on the intended tasks; treat model text as untrusted input to downstream systems.',
    useCases: ['Knowledge assistants that cite permitted internal documents.', 'Document extraction that routes uncertain fields to a reviewer.'],
    checks: ['Grounding and citation evaluation', 'Permission-aware retrieval tests', 'Failure, latency, and cost budgets'],
  },
  'agentic-ai-ai-automation': {
    design: 'Represent work as explicit states with allowed transitions. Give each tool a narrow permission scope and use idempotency, approval checkpoints, execution limits, and action logs. Test recovery from partial completion instead of assuming the model will complete every task in one run.',
    useCases: ['Approval-gated procurement or service-request coordination.', 'Operational assistants that gather evidence before proposing an action.'],
    checks: ['Tool authorisation and approval tests', 'Retry and partial-failure recovery', 'Auditable execution history'],
  },
  'data-transformation': {
    design: 'Inventory sources, owners, schemas, and update frequencies before designing ingestion. Use explicit data contracts, incremental processing, lineage, quality checks, and reconciled migration batches. Keep operational records distinguishable from transformed analytical models.',
    useCases: ['Combining CRM, ERP, and product data in a governed warehouse.', 'Migrating legacy records with reconciliation and exception review.'],
    checks: ['Source-to-target reconciliation', 'Data quality and lineage checks', 'Backfill and recovery procedures'],
  },
  'data-analytics-intelligence': {
    design: 'Agree metric definitions, grain, reporting periods, and access rules with the people making decisions. Build reusable analytical models before dashboards, and trace displayed measures back to reviewed source data. Separate descriptive reporting from predictive estimates.',
    useCases: ['Finance and operations dashboards with shared metric definitions.', 'Product usage analysis with role-appropriate reporting.'],
    checks: ['Metric ownership and definition review', 'Report-to-source reconciliation', 'Access and export testing'],
  },
  'software-engineering': {
    design: 'Model business domains and data ownership before choosing service boundaries. Define interfaces, transaction behaviour, error contracts, and deployment responsibilities. Use code review, automated tests, and observability to make changes understandable to the team that will maintain the system.',
    useCases: ['Replacing spreadsheet-driven business processes with controlled applications.', 'Modernising application modules while preserving working integrations.'],
    checks: ['Domain and API contract tests', 'Automated regression coverage', 'Operational documentation and ownership'],
  },
  'web-application-development': {
    design: 'Map user journeys to accessible page and component structures. Choose rendering and caching strategies by content freshness and interaction needs. Keep identity, authorisation, business rules, and persistence behind tested interfaces, with visible loading, empty, error, and recovery states.',
    useCases: ['Customer and employee portals connected to business systems.', 'Accessible operational workspaces for complex approval journeys.'],
    checks: ['Keyboard and responsive browser coverage', 'Loading and interaction measurements', 'Authorisation and error-state tests'],
  },
  'mobile-application-development': {
    design: 'Choose native or cross-platform delivery against device APIs, offline needs, and release constraints. Specify local storage, synchronisation, conflict resolution, notifications, and identity refresh. Include signing, device coverage, accessibility, and store-release responsibilities in the delivery plan.',
    useCases: ['Field applications that capture work when connectivity is unreliable.', 'Customer mobile experiences with account, booking, and notification flows.'],
    checks: ['Offline and synchronisation scenarios', 'Device and accessibility coverage', 'Release signing and rollback readiness'],
  },
  'saas-platform-engineering': {
    design: 'Make tenancy, provisioning, entitlements, billing events, and operator access explicit. Design tenant isolation across storage, caches, background jobs, and logs. Treat usage metering and payment-provider events as reconciled workflows with retries and duplicate protection.',
    useCases: ['Subscription products with tenant-specific roles and configuration.', 'Multi-organisation platforms with administration and usage reporting.'],
    checks: ['Tenant-isolation tests', 'Billing and entitlement reconciliation', 'Provisioning and recovery checks'],
  },
  'api-development-system-integration': {
    design: 'Define versioned contracts, authentication, rate limits, idempotency, and error semantics for each interface. Choose synchronous calls, events, or batch exchange according to the business workflow. Monitor retries, dead-letter queues, schema changes, and reconciliation across system boundaries.',
    useCases: ['Connecting an order platform to ERP and fulfilment providers.', 'Publishing partner APIs with controlled access and observable behaviour.'],
    checks: ['Consumer contract and compatibility tests', 'Duplicate and retry handling', 'End-to-end reconciliation'],
  },
  'enterprise-product-development': {
    design: 'Discover roles, business rules, workflow exceptions, and integration dependencies with domain owners. Separate configurable policy from application logic where appropriate. Plan administration, reporting, migration, training, and operational support alongside the user-facing release.',
    useCases: ['Organisation-wide workflow and case-management products.', 'Customer platforms that connect multiple internal departments.'],
    checks: ['Role and business-rule coverage', 'Migration and adoption readiness', 'Administrator and support runbooks'],
  },
  'enterprise-solutions': {
    design: 'Create a shared model of business entities, approval boundaries, and systems of record. Connect enterprise workflows through documented contracts and controlled data exchanges. Agree reporting, exception handling, and ownership with the teams responsible for day-to-day operations.',
    useCases: ['Cross-department operational platforms with controlled approvals.', 'Consolidated business workspaces spanning existing enterprise systems.'],
    checks: ['System-of-record alignment', 'Approval and exception scenarios', 'Operational and reporting reconciliation'],
  },
  'erp-crm-solutions': {
    design: 'Map sales, customer, finance, procurement, or inventory processes before configuring a platform. Review master data, extensions, access, and integration limits. Plan reconciled migrations and user acceptance around the actual work rather than copying a legacy screen layout.',
    useCases: ['Lead-to-order workflows connecting CRM and finance operations.', 'Inventory and procurement tools integrated with existing ERP records.'],
    checks: ['Master-data reconciliation', 'Permission and approval validation', 'User acceptance of core workflows'],
  },
  'digital-transformation': {
    design: 'Assess the current operating model, application landscape, and manual handoffs. Prioritise a bounded business improvement with measurable acceptance criteria. Sequence process changes, integration, data migration, training, and governance so the new workflow can be adopted and operated.',
    useCases: ['Replacing disconnected approval and document processes.', 'Connecting customer-facing services to internal operational systems.'],
    checks: ['Baseline and acceptance agreement', 'Incremental rollout and migration', 'Operational ownership and adoption review'],
  },
  'platform-modernisation': {
    design: 'Identify contracts and behaviours that existing users and integrations depend on. Introduce tests around those boundaries, then replace modules in controlled increments. Reconcile migrated data, monitor the parallel operation, and define explicit rollback conditions before cutover.',
    useCases: ['Incremental replacement of a legacy monolith.', 'Moving operational workloads to a maintainable cloud architecture.'],
    checks: ['Behavioural compatibility tests', 'Parallel-run reconciliation', 'Cutover and rollback exercises'],
  },
  'managed-engineering-services': {
    design: 'Agree a service inventory, support boundaries, severity definitions, and ownership model before taking on operations. Connect monitoring, incident handling, dependency updates, release controls, and a prioritised improvement backlog. Capacity and response commitments belong in the engagement agreement.',
    useCases: ['Ongoing maintenance and iteration for a business platform.', 'Reliability and release support for an internal product team.'],
    checks: ['Service and ownership documentation', 'Incident and recovery exercises', 'Release and dependency hygiene'],
  },
  'ui-ux-design': {
    design: 'Research the users, tasks, constraints, and failure states before defining navigation and interaction patterns. Prototype the highest-risk journeys, test them with representative users, and document responsive behaviour, accessibility, and component states for implementation.',
    useCases: ['Simplifying complex employee and customer workflows.', 'Designing accessible account, application, and approval journeys.'],
    checks: ['Task-based usability review', 'Accessible interaction specifications', 'Responsive component-state coverage'],
  },
  'product-design': {
    design: 'Frame the user problem and product assumptions before deciding what to build. Connect research, service context, prioritisation, prototypes, and technical feasibility. Define the smallest useful release and the evidence needed to decide what should follow.',
    useCases: ['Validating a new enterprise product concept.', 'Defining the next increment for an existing digital platform.'],
    checks: ['Problem and assumption clarity', 'Prototype feedback and feasibility', 'Prioritised release definition'],
  },
  'research-insights': {
    design: 'Agree the decisions the research must support, then select suitable interview, observation, survey, or analytical methods. Document recruitment, consent, limitations, and how findings connect to product choices. Keep observed evidence separate from interpretation.',
    useCases: ['Understanding friction in an operational service journey.', 'Testing product assumptions before a major implementation decision.'],
    checks: ['Research question and method alignment', 'Evidence and interpretation traceability', 'Decision-focused findings'],
  },
  'service-design': {
    design: 'Map the end-to-end customer journey together with the staff, systems, policies, and handoffs behind it. Use service blueprints to expose gaps between channels and teams. Define changes to process and ownership alongside any new digital interface.',
    useCases: ['Joining customer self-service with back-office case handling.', 'Redesigning onboarding across multiple departments and channels.'],
    checks: ['Frontstage and backstage alignment', 'Handoff and exception coverage', 'Accountable operational ownership'],
  },
  '3d-digital-experience': {
    design: 'Define the interaction purpose, supported devices, asset pipeline, and performance budget before selecting a rendering stack. Plan scene complexity, progressive loading, input methods, and an accessible alternative for information that should not depend on 3D interaction.',
    useCases: ['Interactive product and spatial experiences for the web.', 'Training or visualisation interfaces based on approved 3D assets.'],
    checks: ['Device and rendering performance', 'Asset loading and fallback behaviour', 'Accessible alternative journeys'],
  },
  'cloud-engineering': {
    design: 'Choose account boundaries, identity, networking, compute, storage, and backup patterns against workload requirements. Use infrastructure as code and environment promotion controls. Agree observability, capacity, data residency, recovery, and cost ownership before deployment.',
    useCases: ['Cloud foundations for a new business application.', 'Reworking infrastructure to improve operational control and maintainability.'],
    checks: ['Infrastructure and access review', 'Backup and recovery exercises', 'Monitoring and cost visibility'],
  },
  'cybersecurity-digital-trust': {
    design: 'Begin with asset ownership, data flows, trust boundaries, and threat scenarios. Review identity, privileges, secrets, logging, dependencies, and incident response with the system owners. Validate remediation and document residual risk rather than equating a checklist with certification.',
    useCases: ['Security review and control design for an enterprise application.', 'Strengthening identity, access, and evidence workflows around a platform.'],
    checks: ['Threat-model and control traceability', 'Remediation verification', 'Incident and access-review readiness'],
  },
  'devops-mlops': {
    design: 'Define reproducible build, test, packaging, and deployment pipelines with controlled environments and secrets. Track application and model versions, evaluation gates, runtime signals, and rollback conditions. Keep production changes traceable to reviewed artefacts.',
    useCases: ['Release automation for a multi-service platform.', 'Model deployment workflows with evaluation and monitoring gates.'],
    checks: ['Reproducible build and release artefacts', 'Environment and secret boundaries', 'Rollback and runtime monitoring'],
  },
  'quality-engineering': {
    design: 'Build a risk-based test strategy around business rules, integrations, data, and operational failure modes. Choose unit, contract, end-to-end, performance, security, and accessibility checks where they provide useful evidence. Make test data, environments, and release criteria explicit.',
    useCases: ['Regression and release verification for enterprise platforms.', 'Cross-device, integration, and non-functional testing of a new product.'],
    checks: ['Risk-to-test coverage', 'Reliable test data and environments', 'Evidence-based release criteria'],
  },
  'digital-platforms-integration': {
    design: 'Map the shared entities, workflow states, and responsibilities across digital platforms. Define event and API contracts, data synchronisation rules, reconciliation, and operator visibility. Treat partner outages and incompatible updates as expected integration scenarios.',
    useCases: ['Connecting a customer platform with operational enterprise tools.', 'Synchronising business records across multiple digital products.'],
    checks: ['Cross-platform state consistency', 'Partner failure and retry scenarios', 'Reconciliation and ownership'],
  },
  'industrial-iot-industry-4-0': {
    design: 'Review assets, available signals, gateway constraints, network conditions, and operational responsibilities. Define device identity, telemetry contracts, buffering, and data quality checks. Validate the connection to enterprise workflows before using signals to drive an operational action.',
    useCases: ['Equipment visibility connected to maintenance work.', 'Production and energy data collection for operational reporting.'],
    checks: ['Device and telemetry validation', 'Connectivity-loss handling', 'Operational integration and access controls'],
  },
  'embedded-systems-firmware-engineering': {
    design: 'Agree hardware interfaces, timing requirements, memory budgets, communication protocols, and update constraints with hardware owners. Plan bring-up, diagnostics, test fixtures, secure update behaviour, and recovery. Specialist equipment and any required assurance are scoped before delivery.',
    useCases: ['Firmware for a connected product prototype.', 'Device communication and diagnostics for an existing hardware platform.'],
    checks: ['Hardware-interface and timing tests', 'Update and recovery behaviour', 'Target-device validation'],
  },
  'industrial-automation-robotics': {
    design: 'Map the operating process, equipment interfaces, task sequence, and human responsibilities before automating. Separate supervisory software from safety-critical controls. Simulation, commissioning conditions, specialist access, and independent safety assessment requirements are agreed explicitly.',
    useCases: ['Supervisory coordination and reporting around automated equipment.', 'Prototype robotics workflows with operator review and controlled testing.'],
    checks: ['Interface and task-sequence validation', 'Operator override and exception handling', 'Commissioning and assurance responsibilities'],
  },
  'digital-twins-simulation': {
    design: 'Define what decision a model should support and which physical or operational behaviours it must represent. Record data sources, assumptions, model fidelity, update frequency, and validation limits. Compare model outputs with reviewed observations before using them in planning.',
    useCases: ['Operational scenario analysis for assets or processes.', 'Visualisation and simulation prototypes linked to approved source data.'],
    checks: ['Model assumptions and fidelity review', 'Source-data and observation comparison', 'Documented limits of use'],
  },
  'drones-autonomous-systems': {
    design: 'Start with a bounded research or operational use case, vehicle interfaces, sensing, communications, and human oversight. Define simulation and controlled-test conditions before field activity. Hardware access, specialist skills, permissions, and relevant safety requirements are separately scoped.',
    useCases: ['Controlled prototypes for sensing and autonomous workflow research.', 'Ground-side telemetry, mission records, and review tools.'],
    checks: ['Simulation and controlled-test evidence', 'Communication-loss and operator intervention', 'Explicit field-test and safety responsibilities'],
  },
};
