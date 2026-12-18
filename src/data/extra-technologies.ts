import type { Technology } from '../types';
export const extraTechnologies: Technology[] = [
  {
    slug: 'angular',
    name: 'Angular',
    category: 'frontend-web-technologies',
    summary:
      'A web application framework with components, dependency injection and an integrated approach to application structure.',
    what: 'Angular provides a framework and tooling for building browser applications. Components define interface behaviour, while services and dependency injection help organize shared responsibilities.',
    why: 'A team may prefer an integrated framework when consistent architecture, forms, routing and application conventions matter across a substantial interface.',
    useCases: [
      'Role-based enterprise interfaces',
      'Applications with complex forms and workflow states',
      'Teams that benefit from shared framework conventions',
    ],
    benefits: [
      'Integrated application patterns',
      'Dependency injection and component structure',
      'Established tooling and testing approaches',
    ],
    limitations: [
      'Framework conventions require team familiarity',
      'Application design still determines maintainability',
      'Large interfaces need deliberate loading and rendering choices',
    ],
    compatible: ['TypeScript', 'Node.js', 'PostgreSQL', 'Azure'],
    applications: [
      'Operational portals with explicit roles and approval steps',
      'Business applications with complex validated forms',
    ],
    relatedServices: ['web-application-development', 'enterprise-product-development', 'ui-ux-design'],
  },
  {
    slug: 'vue',
    name: 'Vue.js',
    category: 'frontend-web-technologies',
    summary:
      'A component-based web framework that can support incremental interface enhancement or a complete application.',
    what: 'Vue combines a reactive interface model with components and an ecosystem for application development. It can be introduced into a smaller interface or used with an application framework for broader rendering and routing needs.',
    why: 'It is useful to assess when a team wants a progressive adoption path and a component model suited to its application and experience.',
    useCases: [
      'Incremental improvements to existing interfaces',
      'Interactive customer and employee applications',
      'Component-based product experiences',
    ],
    benefits: [
      'Flexible adoption across different page architectures',
      'Component and reactivity conventions',
      'Ecosystem options for routing and rendering',
    ],
    limitations: [
      'Architecture choices still need consistent team ownership',
      'The broader application stack must be selected deliberately',
      'Third-party components require accessibility and maintenance review',
    ],
    compatible: ['TypeScript', 'Node.js', 'PostgreSQL', 'AWS'],
    applications: [
      'Customer interfaces connected to existing services',
      'Operational tools with reusable interaction patterns',
    ],
    relatedServices: ['web-application-development', 'software-engineering', 'ui-ux-design'],
  },
  {
    slug: 'anthropic-claude',
    name: 'Anthropic Claude',
    category: 'generative-ai-llm-agentic-ai',
    summary:
      'A model API option for language and multimodal applications, with task-specific evaluation and controlled tool integration.',
    what: 'Claude models can be accessed through provider APIs and integrated into language, document and tool-assisted applications. The surrounding application remains responsible for permissions, validation, data handling and consequential actions.',
    why: 'Model selection should compare representative task performance, latency, cost, available interfaces and operating requirements rather than rely on a general benchmark or brand name.',
    useCases: [
      'Document and knowledge assistance',
      'Bounded tool-assisted workflows',
      'Content transformation with review',
    ],
    benefits: [
      'API-based model integration',
      'Support for structured tool interaction patterns',
      'A provider option for task-based comparison',
    ],
    limitations: [
      'Outputs may be inaccurate or unsupported',
      'Permissions and business rules must be enforced independently',
      'Provider limits, data terms and cost affect the architecture',
    ],
    compatible: ['Python', 'TypeScript', 'LangChain', 'Vector databases'],
    applications: [
      'Assisted document workflows with source review',
      'Agents with independently authorized tools',
    ],
    relatedServices: ['generative-ai-llm-engineering', 'agentic-ai-ai-automation', 'artificial-intelligence'],
  },
  {
    slug: 'tensorflow',
    name: 'TensorFlow',
    category: 'artificial-intelligence-machine-learning',
    summary:
      'A machine-learning ecosystem for defining, training, evaluating and deploying models against a specific prediction task.',
    what: 'TensorFlow provides tools for numerical computation and machine learning, including higher-level model development interfaces and deployment-related components. A production system also needs data preparation, evaluation and operational ownership.',
    why: 'Evaluate it against the model type, deployment target, existing code and team skills. Export, serving and device constraints can matter as much as the training experience.',
    useCases: [
      'Supervised learning workflows',
      'Model serving in an application',
      'Workloads with a defined model deployment target',
    ],
    benefits: [
      'Broad model-development ecosystem',
      'Training and deployment tooling',
      'Multiple integration and deployment options',
    ],
    limitations: [
      'Data and evaluation quality remain the main dependencies',
      'Deployment compatibility must be tested for the target',
      'Framework complexity and operating cost need review',
    ],
    compatible: ['Python', 'Docker', 'Kubernetes', 'AWS'],
    applications: [
      'Prediction services with monitored inputs and outcomes',
      'Evaluated vision or classification workflows',
    ],
    relatedServices: ['artificial-intelligence', 'devops-mlops', 'data-transformation'],
  },
  {
    slug: 'pytorch',
    name: 'PyTorch',
    category: 'artificial-intelligence-machine-learning',
    summary:
      'A tensor and automatic-differentiation framework for developing and evaluating machine-learning models.',
    what: 'PyTorch supports model development with tensors, automatic differentiation and a Python-oriented ecosystem. Production use requires a deliberate path from experimentation to reproducible training, export and serving.',
    why: 'Assess it when the modelling workflow, available libraries and team experience fit the task. Compare the complete deployment and maintenance path, not only how quickly an experiment can be written.',
    useCases: [
      'Model experimentation and custom training',
      'Computer-vision or language-model workflows',
      'Research-to-production engineering',
    ],
    benefits: [
      'Flexible model-development workflow',
      'Broad ecosystem of models and libraries',
      'Tools for training and deployment integration',
    ],
    limitations: [
      'Experiments need reproducibility and version control',
      'Serving and export constraints require separate validation',
      'Model and data quality are not guaranteed by the framework',
    ],
    compatible: ['Python', 'Docker', 'Kubernetes', 'OpenAI'],
    applications: [
      'Task-specific models evaluated against representative examples',
      'ML services with versioned data and model releases',
    ],
    relatedServices: ['artificial-intelligence', 'devops-mlops', 'quality-engineering'],
  },
];
