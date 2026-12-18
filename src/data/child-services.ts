import type { ServiceSlug } from '../types';
export type ChildService = {
  parent: ServiceSlug;
  slug: string;
  name: string;
  summary: string;
  challenge: string;
  scope: string[];
  deliverables: string[];
  flow: string[];
  checks: string[];
  useCases: { title: string; body: string }[];
  stack: string[];
  question: string;
  answer: string;
};
export const childServices: ChildService[] = [
  {
    parent: 'artificial-intelligence',
    slug: 'ai-consulting',
    name: 'AI Consulting',
    summary:
      'Turn an AI opportunity into a scoped use case, data-readiness assessment, evaluation plan and implementation roadmap.',
    challenge:
      'A technology ambition needs a clear decision, an accountable owner and evidence that the proposed approach can help. Discovery should expose weak data and integration assumptions before a major build commitment.',
    scope: [
      'Use-case and business-process assessment',
      'Data ownership, availability and quality review',
      'Architecture and model options',
      'Risk, evaluation and operating-cost planning',
    ],
    deliverables: [
      'Prioritised use-case map',
      'Feasibility findings and assumptions',
      'Prototype/evaluation brief',
      'Phased implementation roadmap',
    ],
    flow: [
      'Business decision',
      'Data and risk evidence',
      'Options and evaluation',
      'Delivery recommendation',
    ],
    checks: [
      'A measurable target and baseline',
      'Identified data and decision owners',
      'Documented dependencies and unanswered questions',
    ],
    useCases: [
      {
        title: 'Operational prediction',
        body: 'Assess whether forecasting or classification can support a defined planning decision.',
      },
      {
        title: 'Employee assistance',
        body: 'Evaluate a bounded search or document workflow with access and review requirements.',
      },
    ],
    stack: ['Python', 'OpenAI', 'PostgreSQL', 'AWS'],
    question: 'Does consulting always lead to an AI implementation?',
    answer:
      'No. A useful assessment can recommend a simpler rules-based workflow, better data foundations or no model at all. The output should explain the evidence and trade-offs behind the recommendation.',
  },
  {
    parent: 'generative-ai-llm-engineering',
    slug: 'rag-development',
    name: 'RAG Development',
    summary:
      'Build retrieval-augmented applications around governed sources, relevant context, source citations and measured answer quality.',
    challenge:
      'A model cannot reliably answer from private or changing business information without a retrieval and permission strategy. Document ingestion, source updates and evaluation need to be designed as one system.',
    scope: [
      'Source ingestion and document lifecycle',
      'Chunking, embeddings and vector retrieval',
      'Reranking, context and citation design',
      'Access-aware evaluation and production monitoring',
    ],
    deliverables: [
      'Source and ingestion contracts',
      'Retrieval and permission architecture',
      'Grounded-answer evaluation set',
      'Refresh, fallback and monitoring runbook',
    ],
    flow: [
      'Permitted source material',
      'Ingestion and retrieval',
      'Context and model',
      'Cited answer or handoff',
    ],
    checks: [
      'Retrieval relevance and citation support',
      'Cross-role access isolation',
      'Behaviour with missing or conflicting sources',
    ],
    useCases: [
      {
        title: 'Enterprise knowledge search',
        body: 'Help employees find answers within the documents they are permitted to access.',
      },
      {
        title: 'Document-based assistance',
        body: 'Connect a review workflow to source passages and a clear path for uncertain answers.',
      },
    ],
    stack: ['Python', 'OpenAI', 'LangChain', 'Vector databases', 'PostgreSQL'],
    question: 'How is RAG different from fine-tuning?',
    answer:
      'RAG retrieves relevant material at request time. Fine-tuning changes model weights using a training dataset. The choice depends on whether the problem is access to changing information, specialised behaviour, or both; either approach still needs evaluation.',
  },
  {
    parent: 'agentic-ai-ai-automation',
    slug: 'ai-agent-development',
    name: 'AI Agent Development',
    summary:
      'Develop bounded agents with explicit tools, state, action permissions, approval checkpoints and recovery behaviour.',
    challenge:
      'An agent that can call tools also needs limits on which actions it may take. Execution history, partial failures and the point where a person must decide are part of the product design.',
    scope: [
      'Task decomposition and orchestration',
      'Tool and function contracts',
      'State, retries and idempotency',
      'Human approvals, monitoring and evaluations',
    ],
    deliverables: [
      'Task/state and orchestration map',
      'Tool permissions and interface contracts',
      'Failure and approval test scenarios',
      'Operational visibility and intervention plan',
    ],
    flow: [
      'User objective',
      'Controlled agent state',
      'Approved tools and approvals',
      'Recorded result or recovery',
    ],
    checks: [
      'Denied and out-of-scope tool actions',
      'Repeated and partially completed requests',
      'Human override and auditable outcomes',
    ],
    useCases: [
      {
        title: 'Service-request coordination',
        body: 'Gather evidence, propose an action and obtain approval before updating an operational system.',
      },
      {
        title: 'Internal process assistance',
        body: 'Coordinate approved tools across a bounded workflow while preserving record ownership.',
      },
    ],
    stack: ['Python', 'TypeScript', 'OpenAI', 'PostgreSQL'],
    question: 'What makes an agent safe enough to operate?',
    answer:
      'There is no universal safety switch. The design needs scoped tools, independent authorization, action limits, validation, review for consequential steps and evidence from realistic failure scenarios.',
  },
  {
    parent: 'agentic-ai-ai-automation',
    slug: 'rpa-development',
    name: 'RPA Development',
    summary:
      'Automate repeatable application tasks with defined rules, secure access, exception handling and operational visibility.',
    challenge:
      'Repeated data entry and application handoffs are time-consuming, but automating an unclear process can simply repeat mistakes faster. The first task is to define stable rules and the exceptions that require a person.',
    scope: [
      'Process and exception assessment',
      'Application/API automation',
      'Credential and execution boundaries',
      'Scheduling, logs and operational handoff',
    ],
    deliverables: [
      'Process and rule specification',
      'Automation workflow',
      'Exception and recovery tests',
      'Operating, access and maintenance runbook',
    ],
    flow: [
      'Structured request',
      'Rules and application steps',
      'Validation and exceptions',
      'Reconciled completion',
    ],
    checks: [
      'Correct handling of repeated inputs',
      'Recoverability after an application change or outage',
      'Human ownership of exceptions',
    ],
    useCases: [
      {
        title: 'Administrative handoffs',
        body: 'Move validated records between approved systems while recording the source and outcome.',
      },
      {
        title: 'Repetitive reporting',
        body: 'Collect, reconcile and route recurring operational outputs for review.',
      },
    ],
    stack: ['Python', 'TypeScript', 'Playwright', 'PostgreSQL'],
    question: 'Should RPA or an AI agent handle the process?',
    answer:
      'Use deterministic automation for stable rules and known application steps. Model-assisted reasoning may help with unstructured inputs, but it adds evaluation and control needs. The approaches can be combined with explicit review boundaries.',
  },
  {
    parent: 'web-application-development',
    slug: 'progressive-web-app-development',
    name: 'Progressive Web App Development',
    summary:
      'Create installable web applications with deliberate offline behaviour, reliable updates and responsive interaction.',
    challenge:
      'A web application used on unreliable connections must explain what is cached, what is pending and when records have actually synchronized. Installation should not hide browser and device limitations.',
    scope: [
      'Responsive and installable application design',
      'Service-worker and caching strategy',
      'Offline storage and synchronization',
      'Browser capability and update validation',
    ],
    deliverables: [
      'Offline and connectivity requirements',
      'Application manifest and cache/update policy',
      'Sync and conflict-resolution specification',
      'Browser/device acceptance evidence',
    ],
    flow: [
      'Browser or installed app',
      'Local cache and pending state',
      'Secure application APIs',
      'Reconciled server records',
    ],
    checks: [
      'Offline and interrupted journeys',
      'Cache invalidation and application updates',
      'Cross-browser capability and accessibility',
    ],
    useCases: [
      {
        title: 'Field workflows',
        body: 'Support data capture and clear pending-state behaviour when connectivity changes.',
      },
      {
        title: 'Repeat-use customer tools',
        body: 'Provide a fast, installable web experience with an explicit update strategy.',
      },
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js'],
    question: 'Can a PWA replace every native mobile app?',
    answer:
      'No. Browser support, background execution and device APIs vary. A PWA fits some audiences and tasks; native development may be needed for deeper platform integration. The choice should follow device requirements and realistic tests.',
  },
  {
    parent: 'mobile-application-development',
    slug: 'android-app-development',
    name: 'Android App Development',
    summary:
      'Build Android applications with Kotlin architecture, device integration, reliable lifecycle handling and Play Store release planning.',
    challenge:
      'Android applications run across varied devices, OS versions and execution conditions. Permissions, background work, offline state and release compatibility need to be tested on the target device population.',
    scope: [
      'Kotlin application and UI architecture',
      'Secure API and local data integration',
      'Device permissions and native capabilities',
      'Compatibility, performance and release preparation',
    ],
    deliverables: [
      'Application and API contracts',
      'Device/OS support matrix',
      'Lifecycle and connectivity tests',
      'Play Store and maintenance handover',
    ],
    flow: [
      'Android interface',
      'View and local state',
      'Native capabilities and APIs',
      'Business services and monitoring',
    ],
    checks: [
      'Permissions, interruptions and lifecycle',
      'Target devices and OS versions',
      'Startup, memory, network and accessibility behaviour',
    ],
    useCases: [
      {
        title: 'Employee and field tools',
        body: 'Connect mobile tasks to enterprise records with device-aware and offline states.',
      },
      {
        title: 'Customer applications',
        body: 'Implement Android journeys that integrate payments, maps or notifications as scoped.',
      },
    ],
    stack: ['Kotlin', 'Android SDK', 'Node.js', 'PostgreSQL'],
    question: 'When should we choose native Android instead of shared code?',
    answer:
      'Native Android is worth assessing when platform behaviour, device capabilities or performance requirements dominate. Shared-code options can reduce duplication for suitable products, but still need native integration and device validation.',
  },
  {
    parent: 'mobile-application-development',
    slug: 'ios-app-development',
    name: 'iOS App Development',
    summary:
      'Develop iOS applications with Swift architecture, Apple ecosystem integrations, privacy-aware device access and App Store preparation.',
    challenge:
      'A reliable iOS product needs consistent interaction, correct permission and lifecycle behaviour, and a release approach suited to the Apple ecosystem. A simulator alone is not sufficient evidence for the final experience.',
    scope: [
      'Swift application and interface architecture',
      'Apple SDK and secure service integration',
      'Device permissions and local state',
      'App Store, performance and compatibility preparation',
    ],
    deliverables: [
      'iOS application/interface specification',
      'Supported device and OS scope',
      'Privacy/lifecycle and integration tests',
      'Release and operational handover',
    ],
    flow: [
      'iOS experience',
      'Application and local state',
      'Apple capabilities and APIs',
      'Business services and diagnostics',
    ],
    checks: [
      'Permissions, privacy and interrupted sessions',
      'Real-device performance and accessibility',
      'Release configuration and backend compatibility',
    ],
    useCases: [
      {
        title: 'Customer experiences',
        body: 'Connect an iPhone journey to the identity, transaction and support systems behind it.',
      },
      {
        title: 'Enterprise applications',
        body: 'Support employee workflows with appropriate device integration and access controls.',
      },
    ],
    stack: ['Swift', 'iOS SDK', 'Node.js', 'PostgreSQL'],
    question: 'Does App Store preparation guarantee approval?',
    answer:
      'No. Store review is controlled by Apple. Delivery should include the relevant configuration, privacy information, test evidence and submission preparation, with review feedback handled within the agreed scope.',
  },
  {
    parent: 'erp-crm-solutions',
    slug: 'erp-development',
    name: 'ERP Development',
    summary:
      'Connect finance, purchasing, inventory and operational workflows through defined ERP modules, master data and integration contracts.',
    challenge:
      'An ERP project needs shared business definitions and controlled transactions, not only screens for separate departments. Migration and reporting must reconcile with the records the organization already relies on.',
    scope: [
      'ERP module and business-process design',
      'Master data and role/approval modelling',
      'Implementation, customization and integration',
      'Migration, reporting and operator validation',
    ],
    deliverables: [
      'Module/process scope',
      'Data and authorization model',
      'Integration and reconciliation contracts',
      'Migration, acceptance and handover plan',
    ],
    flow: [
      'Operational transaction',
      'ERP module and approvals',
      'Master data and integrations',
      'Reconciled business reporting',
    ],
    checks: [
      'Balances, stock and record relationships',
      'Segregation of duties and approval controls',
      'Migration reconciliation and critical business scenarios',
    ],
    useCases: [
      {
        title: 'Manufacturing operations',
        body: 'Connect purchasing, stock, production and financial records around agreed ownership.',
      },
      {
        title: 'Business administration',
        body: 'Coordinate finance, people and procurement workflows with accountable approvals.',
      },
    ],
    stack: ['Python', 'Java', 'PostgreSQL', 'Microsoft Dynamics'],
    question: 'Should the ERP be custom-built or based on an existing platform?',
    answer:
      'Compare process fit, licensing, integrations, customization limits, migration effort and operating ownership. A discovery assessment should explain where configuration is enough and where a custom component is justified.',
  },
  {
    parent: 'erp-crm-solutions',
    slug: 'crm-development',
    name: 'CRM Development',
    summary:
      'Build customer, lead, pipeline and service workflows with clear ownership, useful automation and reliable business integrations.',
    challenge:
      'A CRM must help a team understand the customer and take the next action. Field definitions, sales stages, routing, access and integration with the rest of the business determine whether the records stay useful.',
    scope: [
      'Customer and pipeline modelling',
      'Implementation and workflow customization',
      'Sales/support automation and reporting',
      'Data migration and system integration',
    ],
    deliverables: [
      'Customer and workflow specification',
      'Field, role and integration map',
      'Automation and reporting definitions',
      'Migration and user-acceptance evidence',
    ],
    flow: [
      'Lead or customer interaction',
      'Ownership and pipeline state',
      'Service and sales workflows',
      'Business records and reporting',
    ],
    checks: [
      'Lead routing and access rules',
      'Customer-history completeness',
      'Automation, duplicate handling and migration reconciliation',
    ],
    useCases: [
      {
        title: 'Sales coordination',
        body: 'Give teams a consistent view of lead ownership, activity and pipeline progression.',
      },
      {
        title: 'Customer operations',
        body: 'Connect service requests and follow-ups to the customer record and relevant systems.',
      },
    ],
    stack: ['Salesforce', 'Microsoft Dynamics', 'Node.js', 'PostgreSQL'],
    question: 'Can the CRM connect to the existing ERP or website?',
    answer:
      'Yes, where the systems expose suitable interfaces and access is agreed. The design must specify authoritative records, identifiers, update rules, error handling and reconciliation rather than assuming a connector resolves ownership.',
  },
  {
    parent: 'cloud-engineering',
    slug: 'cloud-migration',
    name: 'Cloud Migration',
    summary:
      'Move applications and data through assessed dependencies, target architecture, migration rehearsals and controlled cutover.',
    challenge:
      'Changing hosting can expose hidden interfaces, data movement limits and operational assumptions. A migration plan needs evidence that the new environment can carry the workload and that recovery is practical.',
    scope: [
      'Workload and dependency assessment',
      'Target architecture and migration waves',
      'Data and application transition',
      'Security, performance, recovery and handover',
    ],
    deliverables: [
      'Migration strategy and wave plan',
      'Target environment and responsibility map',
      'Trial migration and reconciliation results',
      'Cutover, rollback and operating runbook',
    ],
    flow: [
      'Current workloads and data',
      'Target architecture and access',
      'Rehearsed migration waves',
      'Verified operation and recovery',
    ],
    checks: [
      'Dependency and data reconciliation',
      'Security and performance against the baseline',
      'Rehearsed cutover and rollback decisions',
    ],
    useCases: [
      {
        title: 'Application replatforming',
        body: 'Move a bounded application while protecting its consumers and business behaviour.',
      },
      {
        title: 'Data platform transition',
        body: 'Coordinate data transfer, transformation and validation with the application cutover.',
      },
    ],
    stack: ['AWS', 'Azure', 'Google Cloud', 'Terraform', 'Docker'],
    question: 'Is moving to cloud always less expensive?',
    answer:
      'No. Cost depends on the workload, service choices, data movement, operations and commercial terms. Establish a baseline and model the expected operating cost before treating a migration as a saving.',
  },
  {
    parent: 'cybersecurity-digital-trust',
    slug: 'penetration-testing',
    name: 'Penetration Testing',
    summary:
      'Assess authorized applications, APIs, networks or cloud systems with clear rules of engagement, reproducible findings and retesting.',
    challenge:
      'A security assessment needs an agreed boundary and responsible contacts. Findings should explain the affected asset, evidence, consequence and remediation priority without exposing sensitive details unnecessarily.',
    scope: [
      'Written scope and authorization',
      'Web, mobile, API, network or cloud assessment as agreed',
      'Risk-based findings and remediation review',
      'Retest and evidence handling',
    ],
    deliverables: [
      'Rules of engagement and contact plan',
      'Reproducible findings with risk context',
      'Prioritised remediation recommendations',
      'Retest report and agreed exclusions',
    ],
    flow: [
      'Authorized system scope',
      'Controlled assessment',
      'Evidence and risk review',
      'Remediation and retest',
    ],
    checks: [
      'Explicitly authorized targets and methods',
      'Reproducible evidence and secure handling',
      'Retest closure or documented residual risk',
    ],
    useCases: [
      {
        title: 'Pre-release assessment',
        body: 'Review an application or API before expanding its exposure or access.',
      },
      {
        title: 'Control verification',
        body: 'Validate selected risks and remediation within a defined environment.',
      },
    ],
    stack: ['OWASP testing methods', 'API testing', 'Cloud security tooling'],
    question: 'Does a penetration test certify that a system is secure?',
    answer:
      'No. It is a time-bounded assessment of an agreed scope and methods. The report should explain limitations, findings and remediation; it does not establish that every vulnerability has been found or provide an organizational certification.',
  },
  {
    parent: 'managed-engineering-services',
    slug: 'dedicated-development-team',
    name: 'Dedicated Development Team',
    summary:
      'Plan reserved engineering capacity around a shared roadmap, explicit roles, delivery visibility and knowledge continuity.',
    challenge:
      'Long-running product work needs a team model that clarifies priorities, technical ownership and day-to-day collaboration. A list of roles alone does not establish accountability or delivery readiness.',
    scope: [
      'Roadmap and skills assessment',
      'Agreed role mix, leadership and capacity',
      'Onboarding and shared delivery workflow',
      'Quality, reporting and transition responsibilities',
    ],
    deliverables: [
      'Team and responsibility scope',
      'Onboarding and access plan',
      'Review/reporting cadence',
      'Quality and handover expectations',
    ],
    flow: [
      'Roadmap and skills',
      'Onboarding and ownership',
      'Shared backlog and review',
      'Continuity and transition',
    ],
    checks: [
      'Confirmed role availability and responsibilities',
      'Visible acceptance and quality standards',
      'Documented access, reporting and transition processes',
    ],
    useCases: [
      {
        title: 'Continuing product roadmap',
        body: 'Reserve an agreed capacity for connected product increments and operational improvements.',
      },
      {
        title: 'Specialist collaboration',
        body: 'Add a defined mix of skills alongside an existing product or engineering organization.',
      },
    ],
    stack: ['GitHub', 'Jira', 'CI/CD', 'Project-specific stack'],
    question: 'How does a dedicated team differ from staff augmentation?',
    answer:
      'A dedicated engagement defines a coordinated capacity and delivery model for a roadmap. Staff augmentation adds defined roles to the client’s existing process. Product ownership, management and acceptance responsibilities should be explicit in either model.',
  },
  {
    parent: 'quality-engineering',
    slug: 'test-automation',
    name: 'Test Automation',
    summary:
      'Build reliable automated checks around product risk, appropriate test boundaries, representative data and useful failure evidence.',
    challenge:
      'An automation suite is valuable when failures are diagnosable and the coverage protects important behaviour. Automating every interface action can create a slow, fragile suite without improving release confidence.',
    scope: [
      'Risk and coverage assessment',
      'UI, API, integration and component automation',
      'Test data and environment planning',
      'CI execution, reporting and maintenance',
    ],
    deliverables: [
      'Automation strategy and boundaries',
      'Versioned test suites and fixtures',
      'Pipeline/reporting integration',
      'Failure triage and maintenance guidance',
    ],
    flow: [
      'Product risk and contracts',
      'Stable test boundaries',
      'Repeatable execution',
      'Evidence and release decisions',
    ],
    checks: [
      'Reliable execution with controlled data',
      'Useful failures and traceable coverage',
      'Maintainable runtime and pipeline behaviour',
    ],
    useCases: [
      {
        title: 'Frequent application releases',
        body: 'Protect important journeys with a balanced set of component, contract and end-to-end checks.',
      },
      {
        title: 'Integrated platforms',
        body: 'Verify API and cross-system behaviour while controlling external dependencies and failure cases.',
      },
    ],
    stack: ['Playwright', 'Cypress', 'Jest', 'Appium'],
    question: 'Should all testing be automated?',
    answer:
      'No. Exploratory evaluation, usability, accessibility and changing product questions often need human judgement. Automate repeatable checks where they provide reliable, maintainable evidence.',
  },
];
export const childServiceUrl = (item: ChildService) => `/services/${item.parent}/${item.slug}`;
export const childrenForService = (slug: ServiceSlug) => childServices.filter((item) => item.parent === slug);
