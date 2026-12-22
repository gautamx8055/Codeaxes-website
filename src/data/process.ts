import type { ProcessStep } from '../types';

export const deliveryProcess: ProcessStep[] = [
  {
    id: 'discover',
    title: 'Discover',
    body: 'Map the current system, users, constraints, and the decision that the product must make possible.',
  },
  {
    id: 'strategize',
    title: 'Strategize',
    body: 'Align priorities, architecture and a phased roadmap with the business constraints.',
  },
  {
    id: 'design',
    title: 'Design',
    body: 'Shape information architecture, interfaces, and service flows so operators and customers can move with certainty.',
  },
  {
    id: 'build',
    title: 'Build',
    body: 'Deliver reviewable increments of services, data and interfaces with tests and code review.',
  },
  {
    id: 'test',
    title: 'Test',
    body: 'Prove behavior across devices, load, access control, and the messy paths real users take.',
  },
  {
    id: 'launch',
    title: 'Launch',
    body: 'Prepare monitoring, rollout, rollback and ownership so the team can operate the release.',
  },
  {
    id: 'scale',
    title: 'Scale',
    body: 'Use operational evidence and customer feedback to improve reliability, cost and the next release.',
  },
];

export const deliveryStageDetails: Record<string, { outputs: string[]; collaboration: string }> = {
  discover: {
    outputs: ['Current-system and user map', 'Scope, constraints and success criteria'],
    collaboration: 'Share the problem, the systems involved and the people who own the decisions.',
  },
  strategize: {
    outputs: ['Architecture direction and trade-offs', 'Prioritised delivery roadmap'],
    collaboration: 'Agree priorities, dependencies and the first useful increment.',
  },
  design: {
    outputs: ['User journeys and reviewable prototypes', 'Data models and interface contracts'],
    collaboration: 'Review the proposed workflows and agree acceptance criteria.',
  },
  build: {
    outputs: ['Reviewable product increments', 'Versioned code and automated checks'],
    collaboration: 'Give feedback on working software through regular delivery reviews.',
  },
  test: {
    outputs: ['Functional, security and performance evidence', 'Findings and release-readiness checks'],
    collaboration: 'Validate important journeys, exceptions and the remaining release risks.',
  },
  launch: {
    outputs: ['Rollout and rollback plan', 'Monitoring, runbooks and handover'],
    collaboration: 'Confirm release owners, operating contacts and rollout readiness.',
  },
  scale: {
    outputs: ['Reliability and performance review', 'Prioritised improvement backlog'],
    collaboration: 'Use operational feedback to choose the next changes.',
  },
};
