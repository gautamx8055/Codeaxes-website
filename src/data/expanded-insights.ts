import type { Insight } from './insights';
import type { ServiceSlug } from '../types';
type Comparison = {
  slug: string;
  title: string;
  summary: string;
  left: string;
  right: string;
  difference: string;
  fit: string;
  proof: string;
  services: ServiceSlug[];
  technologies: string[];
  industry: string;
  project: string;
  urls: string[];
};
const comparisons: Comparison[] = [
  {
    slug: 'react-vs-angular',
    title: 'React vs Angular: compare the application and the team',
    summary:
      'Compare framework scope, application conventions, team familiarity and operating requirements before choosing a frontend stack.',
    left: 'React',
    right: 'Angular',
    difference:
      'React provides a component model for interfaces; Angular provides an application framework with integrated conventions. This changes how much of the application approach the team selects and maintains around the core interface.',
    fit: 'Assess the existing product, form and workflow complexity, shared conventions, library choices and the people responsible for maintenance. Either option still needs accessible interaction, explicit data access and a tested release path.',
    proof:
      'Prototype one difficult journey: a large validated form, permission-dependent state, slow API and an error recovery path. Compare the clarity of the implementation, delivered JavaScript and interaction behaviour on the target devices.',
    services: ['web-application-development', 'ui-ux-design'],
    technologies: ['react', 'angular'],
    industry: 'education',
    project: 'begin-quest',
    urls: ['https://react.dev/learn', 'https://angular.dev/overview'],
  },
  {
    slug: 'react-vs-vue',
    title: 'React vs Vue: choose an interface architecture deliberately',
    summary:
      'Assess React and Vue against adoption, component design, state ownership and the wider application ecosystem.',
    left: 'React',
    right: 'Vue.js',
    difference:
      'Both support component-based interfaces. Vue offers a progressive framework and its conventions; a React application combines its interface model with deliberately selected application patterns and ecosystem tools.',
    fit: 'Review whether the work is an incremental enhancement or a complete application. Compare state management, routing/rendering choices, testing needs and team familiarity rather than using popularity as a substitute for product requirements.',
    proof:
      'Build the same representative interaction in the proposed architecture. Review complex states, accessibility, dependency choices, loading and how another engineer would trace a failure.',
    services: ['web-application-development', 'software-engineering'],
    technologies: ['react', 'vue'],
    industry: 'retail-e-commerce',
    project: 'brewlab-commerce',
    urls: ['https://react.dev/learn', 'https://vuejs.org/guide/introduction'],
  },
  {
    slug: 'nextjs-vs-react',
    title: 'Next.js vs React: framework and library solve different boundaries',
    summary:
      'Understand how React interface work and Next.js application architecture relate before defining rendering and deployment.',
    left: 'React',
    right: 'Next.js',
    difference:
      'Next.js is a React framework, so this is not a choice between unrelated interface technologies. The decision concerns which application framework, rendering, routing and server/data responsibilities surround React.',
    fit: 'Map public and authenticated routes, freshness, data access, deployment targets and the required browser interactions. A framework can supply useful conventions, but its cache and server/client boundaries still need deliberate design.',
    proof:
      'Trace one request from route to authorized data and back to the interface. Test stale data, private/public cache boundaries, failure states and how much client code the user receives.',
    services: ['web-application-development', 'saas-platform-engineering'],
    technologies: ['nextjs', 'react'],
    industry: 'marketplace-subscription-platforms',
    project: 'emergenie-marketplace',
    urls: ['https://react.dev/learn', 'https://nextjs.org/docs'],
  },
  {
    slug: 'flutter-vs-react-native',
    title: 'Flutter vs React Native: validate the device experience',
    summary:
      'Compare shared-code mobile approaches through native integrations, interface requirements and device evidence.',
    left: 'Flutter',
    right: 'React Native',
    difference:
      'Both can support shared-code mobile development, but they use different interface/runtime approaches and ecosystems. The application still needs deliberate native integrations and platform-specific behaviour.',
    fit: 'Inventory permissions, payments, maps, camera, offline data, background work and any specialist device requirements. Review the existing team and codebase along with library maturity and release/maintenance ownership.',
    proof:
      'Prototype the highest-risk native integration and a representative user journey on real target devices. Measure startup, interaction, memory, accessibility, interrupted sessions and offline synchronization.',
    services: ['mobile-application-development', 'quality-engineering'],
    technologies: ['flutter', 'react-native'],
    industry: 'healthcare-life-sciences',
    project: 'kareman-care-management',
    urls: ['https://docs.flutter.dev/', 'https://reactnative.dev/docs/getting-started'],
  },
  {
    slug: 'nodejs-vs-python',
    title: 'Node.js vs Python: separate runtime choice from workload design',
    summary: 'Compare service, data and model workloads before choosing a language/runtime boundary.',
    left: 'Node.js',
    right: 'Python',
    difference:
      'Node.js is a JavaScript runtime widely used for application services and asynchronous I/O. Python is a language with broad service, data and machine-learning ecosystems. A system can use both when the boundary is justified.',
    fit: 'Review I/O and CPU work, model/data libraries, operational skills, deployment constraints and the cost of cross-service communication. Language preference alone does not establish service scalability or maintainability.',
    proof:
      'Measure the representative workload with realistic dependencies and data. Test latency, concurrency, failure handling, resource use, diagnostics and how the team will update and operate it.',
    services: ['software-engineering', 'api-development-system-integration', 'artificial-intelligence'],
    technologies: ['nodejs', 'python'],
    industry: 'finance-accounting',
    project: 'ai-gst-accounting',
    urls: ['https://nodejs.org/en/learn', 'https://docs.python.org/3/'],
  },
  {
    slug: 'aws-vs-azure',
    title: 'AWS vs Azure: compare a workload and an operating model',
    summary:
      'Choose cloud architecture using workload evidence, existing identity/governance and operational responsibilities.',
    left: 'AWS',
    right: 'Microsoft Azure',
    difference:
      'Both provide broad cloud platforms. A meaningful comparison maps required services, identity, data, networking, reliability and operations to the organization’s actual constraints rather than comparing brand-level feature lists.',
    fit: 'Review existing contracts, team skills, geographic/residency needs, service integrations, support arrangements and cost assumptions. Identify which responsibilities remain with the organization under each proposed architecture.',
    proof:
      'Model an end-to-end workload and recovery path. Test access boundaries, deployment, monitoring, latency, backup/restore and the cost implications of data transfer and sustained demand.',
    services: ['cloud-engineering', 'devops-mlops'],
    technologies: ['aws', 'azure'],
    industry: 'logistics-supply-chain',
    project: 'bmtc-tata-ev-fleet',
    urls: [
      'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',
      'https://learn.microsoft.com/en-us/azure/well-architected/',
    ],
  },
  {
    slug: 'postgresql-vs-mongodb',
    title: 'PostgreSQL vs MongoDB: start with records, queries and consistency',
    summary:
      'Compare relational and document modelling through application behaviour, integrity requirements and measured access patterns.',
    left: 'PostgreSQL',
    right: 'MongoDB',
    difference:
      'PostgreSQL offers a relational model with schemas, constraints and transaction capabilities. MongoDB uses a document model with its own validation, query and transaction facilities. Neither removes the need for a deliberate data model.',
    fit: 'Map record relationships, update boundaries, query patterns, integrity rules, reporting and operational skills. Decide which rules belong in database constraints and which are enforced by the application.',
    proof:
      'Use representative data, realistic indexes and the difficult updates—not only simple reads. Test concurrent operations, conflicting changes, query plans, growth, backups and recovery.',
    services: ['data-transformation', 'software-engineering', 'saas-platform-engineering'],
    technologies: ['postgresql', 'mongodb'],
    industry: 'marketplace-subscription-platforms',
    project: 'emergenie-marketplace',
    urls: ['https://www.postgresql.org/docs/current/', 'https://www.mongodb.com/docs/manual/'],
  },
  {
    slug: 'tensorflow-vs-pytorch',
    title: 'TensorFlow vs PyTorch: compare the path to an operated model',
    summary:
      'Evaluate machine-learning frameworks through reproducibility, deployment targets and task-based evidence.',
    left: 'TensorFlow',
    right: 'PyTorch',
    difference:
      'Both provide machine-learning development ecosystems. Their APIs, libraries and tooling affect development, but the useful comparison includes evaluation, release artifacts, export/serving and the target environment.',
    fit: 'Review model requirements, available libraries, current team experience, hardware and deployment constraints. An experiment that is convenient to write still needs a reproducible and maintainable production path.',
    proof:
      'Run the same representative task with controlled data and evaluation. Compare reproducibility, model quality, training/inference cost, export compatibility and the monitoring/retraining responsibilities.',
    services: ['artificial-intelligence', 'devops-mlops'],
    technologies: ['tensorflow', 'pytorch'],
    industry: 'manufacturing',
    project: 'astro-sri-guru',
    urls: [
      'https://www.tensorflow.org/guide',
      'https://docs.pytorch.org/tutorials/beginner/basics/intro.html',
    ],
  },
];
const comparisonInsights: Insight[] = comparisons.map((c) => ({
  slug: c.slug,
  title: c.title,
  summary: c.summary,
  published: '2026-12-17',
  category: 'comparisons',
  services: c.services,
  technologies: c.technologies,
  industries: [c.industry],
  cases: [c.project],
  sections: [
    { title: 'Compare the right boundaries', paragraphs: [c.difference] },
    {
      title: 'Questions that shape the choice',
      paragraphs: [
        c.fit,
        'Write down what the organization already has, what the product must do, and which constraints are genuinely fixed. Keep assumptions separate from requirements so they can be reviewed after a prototype.',
      ],
    },
    {
      title: 'Evidence before a commitment',
      paragraphs: [
        c.proof,
        'Record the trade-offs and unresolved risks alongside the result. A narrow demonstration should inform a decision, rather than become a promise that every workload or future requirement will behave the same way.',
      ],
    },
    {
      title: 'Make the decision operable',
      paragraphs: [
        'Define the deployment, documentation, ownership and handover expectations before implementation begins. The selected stack should be a system your team can understand and operate after the initial delivery.',
      ],
    },
  ],
  sources: c.urls.map((url, i) => ({ label: `${i === 0 ? c.left : c.right} official documentation`, url })),
  faqs: [
    {
      question: `Is ${c.left} always better than ${c.right}?`,
      answer:
        'No. The useful choice depends on the workload, existing systems, operating constraints and the people responsible for the result. Compare representative evidence rather than assume a universal winner.',
    },
    { question: 'What should a comparison prototype prove?', answer: c.proof },
  ],
}));
const costs = [
  {
    slug: 'mobile-app-development-cost',
    name: 'mobile application',
    title: 'Mobile app development cost: scope the device work before estimating',
    driver:
      'Platforms, device integrations, offline data, application states, design, backend dependencies and store preparation change the implementation effort. A shared codebase does not remove native or device validation.',
    work: 'A useful estimate separates product/design work, app modules, APIs, native capabilities, device testing, release and ongoing maintenance.',
    evidence:
      'Bring target platforms/devices, critical journeys, required integrations, offline expectations and any existing application or backend material.',
    service: 'mobile-application-development' as ServiceSlug,
    tech: ['flutter', 'react-native'],
    industry: 'healthcare-life-sciences',
    project: 'kareman-care-management',
  },
  {
    slug: 'web-application-development-cost',
    name: 'web application',
    title: 'Web application development cost: estimate workflows and interfaces',
    driver:
      'Roles, workflows, data complexity, integrations, interaction states, accessibility and performance requirements shape the work. A screen count alone does not capture the system behind an interface.',
    work: 'Separate discovery/design, frontend, domain/API work, data migration, integrations, quality checks, deployment and support.',
    evidence:
      'Bring user roles, main and exception journeys, data ownership, interface dependencies and the expected operating environment.',
    service: 'web-application-development' as ServiceSlug,
    tech: ['react', 'nodejs'],
    industry: 'finance-accounting',
    project: 'begin-quest',
  },
  {
    slug: 'saas-development-cost',
    name: 'SaaS product',
    title: 'SaaS development cost: account for tenancy, billing and operations',
    driver:
      'Tenant boundaries, roles, subscription rules, billing exceptions, integrations and operational requirements affect the platform beyond its initial user interface.',
    work: 'Separate product discovery, tenancy/identity, application modules, billing/entitlements, support tooling, isolation tests and operating readiness.',
    evidence:
      'Bring tenant and user definitions, pricing/entitlement rules, payment-provider assumptions, integration lists and capacity expectations.',
    service: 'saas-platform-engineering' as ServiceSlug,
    tech: ['postgresql', 'aws'],
    industry: 'marketplace-subscription-platforms',
    project: 'emergenie-marketplace',
  },
  {
    slug: 'ai-development-cost',
    name: 'AI application',
    title: 'AI development cost: include evaluation and operation in the scope',
    driver:
      'Data readiness, source permissions, model approach, evaluation, tool integration, human review and production usage matter alongside the application build. API usage is one cost component, not the complete project.',
    work: 'Separate data preparation, model/application integration, evaluation, security controls, user workflow and ongoing monitoring or retraining.',
    evidence:
      'Bring the intended decision or task, representative examples, data/source owners, sensitive-data boundaries and a definition of acceptable results.',
    service: 'artificial-intelligence' as ServiceSlug,
    tech: ['python', 'openai'],
    industry: 'finance-accounting',
    project: 'ai-gst-accounting',
  },
  {
    slug: 'enterprise-software-development-cost',
    name: 'enterprise software system',
    title: 'Enterprise software cost: expose dependencies before committing',
    driver:
      'Business modules, integration contracts, migration, approval rules, reporting, assurance requirements and organizational adoption can dominate effort. Their owners need to participate in the estimate.',
    work: 'Separate current-state assessment, architecture, modules, system integration, data transition, acceptance, rollout and operating handover.',
    evidence:
      'Bring process maps, system owners, integration access, migration constraints, approval responsibilities and the people who will accept and operate the system.',
    service: 'enterprise-product-development' as ServiceSlug,
    tech: ['nodejs', 'postgresql'],
    industry: 'manufacturing',
    project: 'bmtc-tata-ev-fleet',
  },
];
const costInsights: Insight[] = costs.map((c) => ({
  slug: c.slug,
  title: c.title,
  summary: `Understand the scope drivers, estimate structure and discovery inputs for a ${c.name} without relying on a generic price promise.`,
  published: '2026-12-17',
  category: 'cost-guides',
  services: [c.service],
  technologies: c.tech,
  industries: [c.industry],
  cases: [c.project],
  sections: [
    { title: 'What changes the estimate', paragraphs: [c.driver] },
    {
      title: 'Break the work into reviewable parts',
      paragraphs: [
        c.work,
        'For each part, record assumptions, dependencies, acceptance criteria and the people who must supply access or decisions. A range without these assumptions is difficult to interpret or compare.',
      ],
    },
    {
      title: 'Discovery inputs that reduce uncertainty',
      paragraphs: [
        c.evidence,
        'A short technical review can identify uncertain interfaces or requirements worth prototyping before the full delivery commitment. Estimate the investigation separately when that produces a clearer decision.',
      ],
    },
    {
      title: 'Commercial terms and the cost of operation',
      paragraphs: [
        'Compare the delivery model, scope-change process, licensing, infrastructure, monitoring, support and handover obligations. A project fee and the later operating cost are different decisions.',
        'Codeaxes proposes commercial terms after reviewing the requirement. This guide does not publish a rate card, a fixed quote or a guaranteed delivery period.',
      ],
    },
  ],
  sources: [{ label: 'Codeaxes engagement models', url: '/about/how-we-work' }],
  faqs: [
    {
      question: `Can you quote a ${c.name} from a short description?`,
      answer:
        'A short description can start a conversation. A useful estimate also needs workflow, data, interface, acceptance and operating assumptions.',
    },
    {
      question: 'What makes two proposals comparable?',
      answer:
        'Compare scope, exclusions, deliverables, responsibilities, assurance work, change control, support and operating costs, as well as the headline price.',
    },
  ],
}));
const guides: Insight[] = [
  {
    slug: 'cloud-migration-readiness-checklist',
    title: 'Cloud migration readiness: prove the path before cutover',
    summary:
      'Map workloads, dependencies, data, access, recovery and operating ownership before a cloud transition.',
    published: '2026-12-17',
    category: 'technology-guides',
    services: ['cloud-engineering', 'platform-modernisation'],
    technologies: ['aws', 'azure', 'terraform'],
    industries: ['manufacturing'],
    cases: ['bmtc-tata-ev-fleet'],
    sections: [
      {
        title: 'Inventory responsibilities, not just servers',
        paragraphs: [
          'List application consumers, scheduled jobs, data stores, external providers, identities and the people who operate them. A dependency omitted from the inventory can become an unexpected cutover dependency.',
        ],
      },
      {
        title: 'Agree the target and transition boundary',
        paragraphs: [
          'Select services, regions, networks and access rules against the workload and business requirements. Decide which changes are migration requirements and which are optional redesign work.',
          'For each wave, define data ownership during transition, the compatibility boundary, success checks and a rollback decision owner.',
        ],
      },
      {
        title: 'Rehearse with evidence',
        paragraphs: [
          'Run trial migrations and recovery exercises using representative data and load. Reconcile records and business behaviour, then review security, observability and operational access.',
        ],
      },
      {
        title: 'Hand over the operating system',
        paragraphs: [
          'A successful transition includes monitoring, incident ownership, backup/restore, cost visibility and documentation. The team should know what to do when the new environment is degraded, not only when it is healthy.',
        ],
      },
    ],
    sources: [
      {
        label: 'AWS Well-Architected Framework',
        url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',
      },
      {
        label: 'Azure Well-Architected Framework',
        url: 'https://learn.microsoft.com/en-us/azure/well-architected/',
      },
    ],
    faqs: [
      {
        question: 'Must cloud migration include a full application rewrite?',
        answer:
          'No. Compare the least disruptive approach that can satisfy the requirement. Rehost, replatform, refactor and replacement have different dependencies and evidence needs.',
      },
    ],
  },
  {
    slug: 'healthcare-software-integration-planning',
    title: 'Healthcare integration planning: preserve meaning and access',
    summary:
      'Plan health-record and operational integrations around authoritative records, identifiers, permissions and domain validation.',
    published: '2026-12-17',
    category: 'industry-guides',
    services: ['api-development-system-integration', 'enterprise-product-development'],
    technologies: ['postgresql', 'nodejs'],
    industries: ['healthcare-life-sciences'],
    cases: ['kareman-care-management'],
    sections: [
      {
        title: 'Start with the workflow and record owner',
        paragraphs: [
          'Identify the clinical or operational task, its decision owner and the systems authoritative for each record. An interface name alone does not explain whether identifiers, timestamps and status meanings align.',
        ],
      },
      {
        title: 'Define the interface and exception contract',
        paragraphs: [
          'Agree provider access, supported standards/profiles, field mapping, validation and error handling with the relevant system and domain owners. HL7/FHIR references need specific interface requirements, not an assumption that every system exposes an interchangeable endpoint.',
        ],
      },
      {
        title: 'Protect access and traceability',
        paragraphs: [
          'Define patient/care-team roles, permitted data, consent requirements and audit events. Use approved test material and reviewed channels for any sensitive data exchange.',
          'Domain and compliance specialists should confirm applicable obligations and acceptance evidence for the actual setting. A software feature list does not establish regulatory compliance.',
        ],
      },
      {
        title: 'Validate end-to-end scenarios',
        paragraphs: [
          'Test ordinary and conflicting updates, unavailable systems, duplicate events and recovery. Reconcile source and destination records and review the result with the people who rely on the workflow.',
        ],
      },
    ],
    sources: [{ label: 'HL7 FHIR overview', url: 'https://hl7.org/fhir/overview.html' }],
    faqs: [
      {
        question: 'Does an FHIR interface guarantee interoperable workflows?',
        answer:
          'No. Supported profiles, identifiers, field meaning, authorization, version compatibility and the surrounding workflow still need validation.',
      },
    ],
  },
  {
    slug: 'fintech-transaction-reconciliation',
    title: 'Financial workflow design: make reconciliation a first-class behaviour',
    summary:
      'Design transaction states, provider events, approval boundaries and reconciliation before adding financial automation.',
    published: '2026-12-17',
    category: 'industry-guides',
    services: ['api-development-system-integration', 'erp-crm-solutions', 'cybersecurity-digital-trust'],
    technologies: ['postgresql', 'nodejs'],
    industries: ['banking-fintech', 'finance-accounting'],
    cases: ['traderg-trading', 'zoom-accounts'],
    sections: [
      {
        title: 'Define the state and authority',
        paragraphs: [
          'Identify which system is authoritative for an account, order, payment and balance. Distinguish a requested action from a provider acknowledgement and the final business outcome.',
        ],
      },
      {
        title: 'Expect repeated and late events',
        paragraphs: [
          'External events can repeat or arrive after a timeout. Model identifiers, idempotency, validation and recovery so an uncertain network response cannot silently become a second financial action.',
        ],
      },
      {
        title: 'Reconcile the operational view',
        paragraphs: [
          'Define what must match, which differences are acceptable, who owns exceptions and how adjustments remain traceable. Reports should explain their source and the time at which the records were consistent.',
        ],
      },
      {
        title: 'Review the control boundaries',
        paragraphs: [
          'Agree access, approvals, segregation of duties, audit records and applicable domain requirements. Security and compliance owners need evidence specific to the product and jurisdiction; implementation copy is not certification.',
        ],
      },
    ],
    sources: [
      {
        label: 'HTTP Semantics: idempotent methods',
        url: 'https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2',
      },
      {
        label: 'PostgreSQL constraints',
        url: 'https://www.postgresql.org/docs/current/ddl-constraints.html',
      },
    ],
    faqs: [
      {
        question: 'Is an API success response the same as a reconciled transaction?',
        answer:
          'No. The application needs to interpret the provider contract and reconcile the authoritative business records, including delayed or uncertain states.',
      },
    ],
  },
  {
    slug: 'application-security-design-review',
    title: 'Application security review: connect controls to a workflow',
    summary:
      'Review trust boundaries, authorization, input validation, secrets and release evidence using a concrete application journey.',
    published: '2026-12-17',
    category: 'tutorials',
    services: ['cybersecurity-digital-trust', 'web-application-development', 'quality-engineering'],
    technologies: ['nodejs', 'postgresql'],
    industries: ['it-security-cybersecurity'],
    cases: ['begin-quest'],
    sections: [
      {
        title: 'Trace one meaningful action',
        paragraphs: [
          'Follow a request from the user interface through the service, data and provider boundaries. Mark where identity is established, which operation is authorized and where the business state changes.',
        ],
      },
      {
        title: 'Review failures and untrusted inputs',
        paragraphs: [
          'Specify input shape and limits, error behaviour, dependency timeouts and safe output handling. A hidden interface control is not a substitute for server-side authorization.',
        ],
      },
      {
        title: 'Protect configuration and evidence',
        paragraphs: [
          'Keep credentials out of browser bundles and source repositories. Review access to environments, logs, backups and test data. Security checks should produce actionable evidence without unnecessarily exposing sensitive records.',
        ],
      },
      {
        title: 'Agree the release checks',
        paragraphs: [
          'Test the critical authorization and failure paths, review dependencies and document residual risks. Broader security testing needs an agreed scope and responsible contacts.',
        ],
      },
    ],
    sources: [
      {
        label: 'OWASP Application Security Verification Standard',
        url: 'https://owasp.org/www-project-application-security-verification-standard/',
      },
    ],
    faqs: [
      {
        question: 'Is a framework or automated scan enough to establish security?',
        answer:
          'No. Framework controls and scans can supply useful checks, but the application still needs correct authorization, data handling, configuration, review and evidence for its own workflows.',
      },
    ],
  },
  {
    slug: 'enterprise-ai-adoption-readiness',
    title: 'Enterprise AI adoption: an engineering readiness brief',
    summary:
      'A practical assessment framework for selecting bounded AI work, accountable data and measurable operating outcomes.',
    published: '2026-12-17',
    category: 'whitepapers',
    services: ['artificial-intelligence', 'generative-ai-llm-engineering', 'agentic-ai-ai-automation'],
    technologies: ['python', 'openai', 'anthropic-claude'],
    industries: ['manufacturing', 'finance-accounting'],
    cases: ['astro-sri-guru', 'ai-gst-accounting'],
    sections: [
      {
        title: 'Choose a decision worth improving',
        paragraphs: [
          'Describe the user, task, current process and consequence of an incorrect output. Define what a useful improvement would look like and whether the workflow actually needs a model. This brief is an assessment framework, not a survey of Codeaxes customers or an empirical market study.',
        ],
      },
      {
        title: 'Review data and authority together',
        paragraphs: [
          'Identify source owners, update patterns, permissions and data quality. Separately identify which decisions or actions the application is authorized to take and where a person must review the result.',
        ],
      },
      {
        title: 'Make evaluation a delivery artifact',
        paragraphs: [
          'Build examples of ordinary tasks, missing evidence, uncertain questions and attempts to misuse the system. Record quality, failure, latency and cost separately so a single score does not conceal weak controls.',
        ],
      },
      {
        title: 'Plan the operating responsibility',
        paragraphs: [
          'Assign ownership for source changes, model/configuration versions, user feedback, incidents and retirement. Adoption should include a review of whether the changed workflow remains useful after the initial demonstration.',
        ],
      },
    ],
    sources: [
      {
        label: 'NIST AI Risk Management Framework',
        url: 'https://www.nist.gov/itl/ai-risk-management-framework',
      },
      { label: 'OWASP Top 10 for LLM Applications', url: 'https://genai.owasp.org/llm-top-10/' },
    ],
    faqs: [
      {
        question: 'Does this brief report measured AI adoption statistics?',
        answer:
          'No. It provides questions and engineering considerations for planning. Quantitative business claims require a defined source, population, period and measurement method.',
      },
    ],
  },
];
export const expandedInsights: Insight[] = [...comparisonInsights, ...costInsights, ...guides];
