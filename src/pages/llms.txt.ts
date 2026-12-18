import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { services } from '../data/services';
import { industries } from '../data/industries';
import { absoluteUrl } from '../lib/seo';

export const GET: APIRoute = () => {
  const lines = [
    '# Codeaxes',
    '> Enterprise software engineering, AI, cybersecurity, digital transformation, and connected product development.',
    '',
    `Contact: ${site.email}. Phone: ${site.phone}.`,
    'Project scope, regulatory requirements, delivery capacity, and technology choices are confirmed during discovery. Technology listings do not establish vendor partnership or certification status.',
    '', '## Company and enquiries',
    `- [About Codeaxes](${absoluteUrl('/about')})`,
    `- [How we work](${absoluteUrl('/about/how-we-work')})`,
    `- [Security and compliance](${absoluteUrl('/about/security-compliance')})`,
    `- [Arrange a consultation](${absoluteUrl('/book-consultation')})`,
    `- [Discuss a project](${absoluteUrl('/contact')})`,
    `- [Privacy notice](${absoluteUrl('/privacy')})`,
    `- [Kuroaxe, our marketing partner brand](${site.kuroaxe.absoluteUrl})`,
    '', '## Services',
    ...services.map(service => `- [${service.name}](${absoluteUrl(`/services/${service.slug}`)}): ${service.summary}`),
    '', '## Industry applications',
    ...industries.map(industry => `- [${industry.name}](${absoluteUrl(`/about/industries/${industry.slug}`)}): ${industry.summary}`),
    '', '## Technical resources',
    `- [Technology ecosystem](${absoluteUrl('/about/technologies')})`,
    `- [Engineering insights](${absoluteUrl('/insights')})`,
    `- [Frequently asked questions](${absoluteUrl('/faq')})`,
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
