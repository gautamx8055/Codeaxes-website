import records from './case-evidence.json';
export type CaseEvidence = {
  approved: boolean;
  approvalSource: string;
  approvedOn: string;
  metrics: { label: string; before: string; after: string; period: string; method: string }[];
  screenshots: { src: string; alt: string; caption: string; width: number; height: number }[];
  testimonial?: { quote: string; name: string; role: string };
};
export function caseEvidence(slug: string): CaseEvidence | undefined {
  const item = (records as Record<string, CaseEvidence>)[slug];
  return item?.approved && item.approvalSource && item.approvedOn ? item : undefined;
}
