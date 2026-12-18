import type { ServiceSlug } from '../types';
import {expandedInsights} from './expanded-insights';
export type ResourceCategory = 'technology-guides'|'cost-guides'|'industry-guides'|'comparisons'|'tutorials'|'whitepapers';
export const resourceCategories = [{id:'technology-guides',name:'Technology guides'},{id:'cost-guides',name:'Development cost guides'},{id:'industry-guides',name:'Industry guides'},{id:'comparisons',name:'Technology comparisons'},{id:'tutorials',name:'Technical tutorials'},{id:'whitepapers',name:'Whitepapers and research'}] as const;

export type Insight = { category?:ResourceCategory; technologies?:string[]; industries?:string[]; cases?:string[]; slug: string; title: string; summary: string; published: string; services: ServiceSlug[]; sections: { title: string; paragraphs: string[] }[]; sources: { label: string; url: string }[]; faqs: { question: string; answer: string }[] };

const originalInsights: Insight[] = [
  {
    slug: 'enterprise-ai-assistant-evaluation',
    title: 'What to evaluate before releasing an enterprise AI assistant',
    summary: 'Plan grounding, access controls, task-based evaluation, and human review before an AI assistant becomes part of an enterprise workflow.',
    published: '2026-12-16', services: ['artificial-intelligence', 'generative-ai-llm-engineering', 'agentic-ai-ai-automation', 'quality-engineering'],
    sections: [
      { title: 'Define the task before choosing the model', paragraphs: ['An internal assistant can answer questions, extract fields, find documents, or propose actions. Each task needs different evidence of success. Start with a small set of real questions and the decisions their answers will support.', 'For a Codeaxes discovery conversation, useful inputs include the intended users, source owners, sensitive data boundaries, and examples of acceptable answers. A fluent demonstration is a starting point for investigation, not a release criterion.'] },
      { title: 'Treat retrieved content as data', paragraphs: ['Documents and external content can contain instructions that conflict with the application’s intended behaviour. Retrieval can improve access to relevant information, but does not by itself resolve prompt injection.', 'Keep document permissions enforceable outside the model. Limit tool access, validate structured outputs, and require review before consequential actions. A source citation should help the user inspect evidence; it should not imply that every generated conclusion is correct.'] },
      { title: 'Build a release evidence set', paragraphs: ['Evaluate representative tasks, uncertain questions, missing documents, permission failures, and adversarial content. Record groundedness, task completion, response time, and operating cost separately so a single headline score does not hide a weak control.', 'Agree what happens when the assistant cannot answer. A clear refusal, a source link, or a handoff to a person can be more useful than an unsupported completion.'] },
      { title: 'Keep operation and review connected', paragraphs: ['Version the application configuration and evaluation examples. Assign owners for source updates, failures, and user feedback. Re-run the relevant checks when retrieval, models, prompts, or permissions change.', 'The first useful release should have a bounded job, understood limits, and a way for the operating team to inspect and correct failures.'] },
    ],
    sources: [{ label: 'OWASP: prompt injection risks and mitigations', url: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/' }],
    faqs: [
      { question: 'Does a retrieval-based assistant eliminate prompt injection?', answer: 'No. Retrieval can supply relevant source material, but retrieved content may itself contain malicious or conflicting instructions. Permissions, tool boundaries, validation, and review remain necessary.' },
      { question: 'What should we bring to an AI discovery discussion?', answer: 'Bring the intended task, representative questions, source owners, access requirements, sensitive-data boundaries, and examples of useful answers. These inputs help define an evaluation and release plan.' },
    ],
  },
  {
    slug: 'legacy-platform-modernisation-plan',
    title: 'How to plan a legacy platform migration without a blind cutover',
    summary: 'Identify contracts, reconcile data, and define rollback conditions when modernising an operational platform in controlled increments.',
    published: '2026-12-16', services: ['platform-modernisation', 'digital-transformation', 'enterprise-solutions', 'software-engineering', 'managed-engineering-services'],
    sections: [
      { title: 'Inventory the behaviours people depend on', paragraphs: ['A legacy platform is more than its screens and database. Reports, scheduled tasks, partner interfaces, exports, permissions, and informal operational workarounds may all be part of the business process.', 'Before proposing replacement, identify the systems of record, business owners, consumers, and failure paths. For an initial Codeaxes discussion, an integration inventory and a list of difficult operational exceptions are often more useful than a preferred framework.'] },
      { title: 'Choose a bounded replacement boundary', paragraphs: ['An incremental migration can move selected functionality to new components while the remaining system continues to operate. The boundary must be understandable: a business capability, a consumer interface, or a well-defined workflow.', 'Document which system owns each record during transition. A new interface over an unclear ownership model can preserve the original problem in a different codebase.'] },
      { title: 'Make reconciliation part of the design', paragraphs: ['Define what must match between old and new records, which differences are acceptable, and who resolves exceptions. Use reviewed migration samples and repeatable checks before attempting a full data movement.', 'A parallel run is useful only when the team can explain discrepancies. Keep identifiers, event timing, transformed values, and adjustments traceable to their source.'] },
      { title: 'Agree the cutover decision in advance', paragraphs: ['Write down the release evidence, operational readiness checks, rollback triggers, and decision owners. Rehearse the parts of the plan that would be difficult to improvise under pressure.', 'Modernisation is complete when users, operators, and downstream systems can rely on the new workflow and the retired responsibility has a clear owner. Replacing technology alone does not establish that outcome.'] },
    ],
    sources: [{ label: 'Microsoft Azure Architecture Center: Strangler Fig pattern', url: 'https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig' }],
    faqs: [
      { question: 'Must the entire legacy platform be replaced at once?', answer: 'No. A suitable boundary can allow incremental replacement. The migration still needs clear data ownership, interface compatibility, reconciliation, and rollback planning.' },
      { question: 'What should determine whether cutover proceeds?', answer: 'Agreed evidence should cover business behaviour, reconciled data, operational readiness, recovery, and the people responsible for the decision. Those criteria should be defined before the cutover window.' },
    ],
  },
  {
    slug: 'reliable-api-integration-checklist',
    title: 'What a reliable API integration needs beyond a successful request',
    summary: 'Plan contracts, retries, duplicate protection, reconciliation, and operational ownership before connecting business-critical systems.',
    published: '2026-12-16', services: ['api-development-system-integration', 'digital-platforms-integration', 'cloud-engineering', 'devops-mlops', 'quality-engineering'],
    sections: [
      { title: 'Define the business transaction', paragraphs: ['A response code does not explain the full state of a business workflow. Decide what the sending system requests, what the receiving system commits, and how both parties learn the final result.', 'For a Codeaxes integration discussion, bring example payloads, interface ownership, expected update frequency, access requirements, and the exceptions operators already handle manually.'] },
      { title: 'Design retry behaviour deliberately', paragraphs: ['A timeout can leave the sender uncertain whether a change happened. HTTP method semantics help distinguish idempotent operations, but a business integration still needs a clear policy for safely repeating work.', 'Use a stable operation identity where appropriate, preserve processing state, and define what happens when a duplicate arrives. Do not assume a generic retry loop is safe for a payment, booking, or inventory adjustment.'] },
      { title: 'Plan reconciliation and exceptions', paragraphs: ['Define how records are compared across systems and how missing, delayed, rejected, or contradictory updates are surfaced. An operator should be able to follow an event to its related business record without searching unrelated logs.', 'Keep retries bounded. Route persistent failures to a reviewable queue with context and an accountable owner. Recovery should preserve the original intent and the history of interventions.'] },
      { title: 'Treat operation as part of the interface', paragraphs: ['Version contracts, document limits and authentication, and monitor the signals that reveal a broken workflow. Test provider outages, schema changes, expired credentials, duplicate delivery, and partial completion.', 'Agree who responds when an integration stops reconciling. The implementation is useful when the business can recognise, understand, and recover from failures as well as process successful requests.'] },
    ],
    sources: [{ label: 'IETF RFC 9110: idempotent HTTP methods', url: 'https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2' }],
    faqs: [
      { question: 'Is it always safe to retry a failed API request?', answer: 'No. A connection failure can leave the outcome uncertain. Safe retries depend on operation semantics and an explicit duplicate-handling policy for the business transaction.' },
      { question: 'Why does an integration need reconciliation?', answer: 'Systems can disagree after delayed, missing, duplicate, or partially processed updates. Reconciliation makes those differences visible and gives operators a controlled way to resolve them.' },
    ],
  },
];

export const insights: Insight[] = [...originalInsights.map((item,index)=>({...item,category: (index===2?'tutorials':'technology-guides') as ResourceCategory,technologies: index===0?['openai','python']:index===1?['postgresql','nodejs']:['nodejs','postgresql'],industries:index===0?['finance-accounting']:index===1?['manufacturing']:['marketplace-subscription-platforms'],cases:index===0?['astro-sri-guru']:index===1?['begin-quest']:['emergenie-marketplace']})),...expandedInsights];

export function insightsForService(slug: ServiceSlug) { return insights.filter(insight => insight.services.includes(slug)); }
