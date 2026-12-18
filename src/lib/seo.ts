import catalogue from '../data/client-catalogue.json';
import { site } from '../data/site';

export function withBase(path: string) {
  if (!path || /^(https?:|mailto:|tel:)/i.test(path)) return path;
  if (path.startsWith('#')) return path;
  const [pathname, hash] = path.split('#');
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  if (base && (pathname === base || pathname.startsWith(`${base}/`))) {
    return path;
  }
  const next = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const joined = `${base}${next}` || '/';
  return hash ? `${joined}#${hash}` : joined;
}

export function withoutBase(pathname: string) {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  if (base && (pathname === base || pathname.startsWith(`${base}/`))) {
    return pathname.slice(base.length) || '/';
  }
  return pathname || '/';
}

export function absoluteUrl(path: string) {
  if (path.startsWith('http')) return path;
  return new URL(withBase(path), new URL(site.url).origin).href;
}

export type Breadcrumb = { label: string; href: string };
export function breadcrumbsFor(path: string, title: string): Breadcrumb[] {
  const parts = path.split('/').filter(Boolean);
  const labels: Record<string, string> = { about: 'About', services: 'Services', industries: 'Industries', technologies: 'Technologies', 'case-studies': 'Case studies', insights: 'Insights', careers: 'Careers' };
  const items: Breadcrumb[] = [{ label: 'Home', href: '/' }];
  parts.forEach((part, index) => items.push({ label: index === parts.length - 1 ? title : part === 'booking' ? 'Consultation' : labels[part] || catalogue.serviceGroups.flatMap(group => group.services).find(service => service.slug === part)?.name || part.replace(/-/g, ' '), href: part === 'booking' ? '/book-consultation' : `/${parts.slice(0, index + 1).join('/')}` }));
  return items;
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) };
}

export const safeJson = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');

export function titleTemplate(page: string) {
  if (page === site.name) return `${site.name} | ${site.tagline}`;
  return `${page} | ${site.name}`;
}
