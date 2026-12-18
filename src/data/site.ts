const origin = (import.meta.env.SITE || 'https://www.codeaxes.com').replace(/\/$/, '');
const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
const siteUrl = `${origin}${base}`;

export const site = {
  name: 'Codeaxes',
  legalName: 'Codeaxes',
  tagline: 'Enterprise engineering. Intelligent systems.',
  url: siteUrl,
  locale: 'en_IN',
  email: 'codeaxesonly@gmail.com',
  phone: '+91 98991 24215',
  address: {
    line1: 'No. 1 & 2, A1 Block',
    city: 'Kundanahalli',
    region: 'Karnataka',
    postal: '560037',
    country: 'India',
    countryCode: 'IN',
  },
  hours: 'Monday-Friday, 9:00-18:00 IST',
  social: {
    linkedin: 'https://www.linkedin.com/company/codeaxes',
    github: 'https://github.com/codeaxes',
    x: 'https://x.com/codeaxes',
    dribbble: 'https://dribbble.com/codeaxes',
  },
  kuroaxe: {
    name: 'Kuroaxe',
    // In-site link (works on localhost, previews and production).
    url: `${base}/kuroaxe`,
    // Full URL for structured data and plain-text mentions.
    absoluteUrl: `${siteUrl}/kuroaxe`,
    label: 'Marketing services by our partner brand',
  },
  cta: {
    primary: { label: 'Book consultation', href: '/book-consultation' },
    secondary: { label: 'Explore our work', href: '/about/case-studies' },
  },
} as const;

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  description: site.tagline,
  email: site.email,
  telephone: site.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postal,
    addressCountry: site.address.countryCode,
  },
  sameAs: Object.values(site.social),
};
