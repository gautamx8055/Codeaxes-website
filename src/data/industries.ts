import type { Industry } from '../types';
import { industryCatalogue } from './catalogue';
import { industryProfiles } from './industry-profiles';

export const industries: Industry[] = industryCatalogue.map(industry => {
  const profile = industryProfiles[industry.slug];
  if (!profile) throw new Error(`Missing industry profile: ${industry.slug}`);
  return { ...industry, ...profile };
});

// Preserve previously published directory fragments as the taxonomy changes.
export const legacyIndustryAnchors: Record<string, string> = {
  'saas-technology': 'cross-industry-practices',
  healthcare: 'healthcare-life-sciences', fintech: 'banking-fintech', ecommerce: 'retail-e-commerce',
  logistics: 'logistics-supply-chain', media: 'entertainment-media',
  'aerospace-defence': 'aviation', 'appliances-consumer-goods': 'retail-e-commerce',
  'banking-financial-services': 'banking-fintech', 'communications-telecom': 'it-security-cybersecurity',
  'construction-infrastructure': 'real-estate', 'education-edtech': 'education',
  'energy-utilities': 'energy-ev-mobility', insurance: 'banking-fintech',
  'industrial-manufacturing': 'manufacturing', 'media-entertainment': 'entertainment-media',
  'mining-oil-gas': 'energy-ev-mobility', 'rail-transportation': 'logistics-supply-chain',
  'semiconductor-electronics': 'manufacturing', 'agriculture-food': 'agriculture-agritech',
};

export function getIndustry(slug: string): Industry | undefined {
  return industries.find(industry => industry.slug === slug);
}

export const industryCaseStudies: Record<string, string[]> = {
  education: ['lingowayz-learning'], 'games-sports': ['bounty-bunch', 'ipl-wpl-rcb-mi'],
  'real-estate': ['brainy-construction-finance'], 'entertainment-media': ['call-sheet-management'],
  'travel-tourism': ['shaab-travel'], 'healthcare-life-sciences': ['kareman-care-management'],
  'finance-accounting': ['zoom-accounts', 'ai-gst-accounting'], 'banking-fintech': ['traderg-trading'],
  'retail-e-commerce': ['scankar-pos', 'brewlab-commerce'], 'automotive-mobility': ['bmtc-tata-ev-fleet'],
  'energy-ev-mobility': ['bmtc-tata-ev-fleet'],
  'events-ticketing': ['utkarsh-bank-event', 'western-digital-event'],
  'marketplace-subscription-platforms': ['emergenie-marketplace', 'astro-sri-guru'],
  'restaurants-food-tech': ['brewlab-commerce'],
};
