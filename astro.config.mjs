// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import node from '@astrojs/node';
import netlify from '@astrojs/netlify';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import serviceRedirects from './src/data/service-redirects.json' with { type: 'json' };
import catalogue from './src/data/client-catalogue.json' with { type: 'json' };
import publicationApprovals from './src/data/publication-approvals.json' with { type: 'json' };

// Production serves Codeaxes at the domain root and Kuroaxe at /kuroaxe:
//   https://www.codeaxes.com/          -> Codeaxes
//   https://www.codeaxes.com/kuroaxe/  -> Kuroaxe (src/pages/kuroaxe)
// The GitHub Pages preview overrides these with SITE_URL and BASE_PATH (see .github/workflows/deploy.yml).
const siteUrl = (process.env.SITE_URL || 'https://www.codeaxes.com').replace(/\/$/, '');
const basePath = process.env.BASE_PATH || '/';
const basePrefix = basePath === '/' ? '' : basePath.replace(/\/$/, '');
const sitemapExcludedPaths = new Set([
  `${basePrefix}/404`,
  `${basePrefix}/booking/manage`,
  `${basePrefix}/about/testimonials`,
  `${basePrefix}/careers/role`,
  `${basePrefix}/kuroaxe/404`,
]);
if (publicationApprovals.approvedClientNames.length === 0) sitemapExcludedPaths.add(`${basePrefix}/about/clients`);
const isVercel = process.env.VERCEL === '1';
const isNetlify = !isVercel && process.env.NETLIFY === 'true';

// The Node adapter normally keeps redirects in its server manifest. GitHub
// Pages publishes only dist/client, so its sub-path preview also needs HTML
// redirect files. Run this after the adapter's config hook.
/** @type {import('astro').AstroIntegration} */
const staticPreviewRedirects = {
  name: 'static-preview-redirects',
  hooks: {
    'astro:config:setup': ({ updateConfig }) => {
      updateConfig({ build: { redirects: true } });
    },
  },
};

export default defineConfig({
  site: siteUrl,
  base: basePath,
  trailingSlash: 'never',
  output: 'static',
  // The first screen should not wait for separate component stylesheet requests.
  build: { inlineStylesheets: 'always' },
  redirects: {
    ...Object.fromEntries(catalogue.industries.map(industry => [`/industries/${industry.slug}`, { status: 301, destination: `${basePrefix}/about/industries/${industry.slug}` }])),
    '/industries/healthcare': { status: 301, destination: `${basePrefix}/about/industries/healthcare-life-sciences` },
    ...Object.fromEntries(Object.entries(serviceRedirects).map(([oldSlug, target]) => [
    `/services/${oldSlug}`,
    { status: 301, destination: `${basePath === '/' ? '' : basePath.replace(/\/$/, '')}/services${target ? `/${target}` : ''}` },
  ])),
  },
  // Use the host's deployment format; a standalone Node build puts pages in
  // dist/client, which Vercel cannot publish correctly as a dist/ static site.
  adapter: isVercel
    ? vercel({ includeFiles: ['./data/jobs.json'] })
    : isNetlify ? netlify() : node({ mode: 'standalone' }),
  integrations: [
    ...(basePath !== '/' && !isNetlify && !isVercel ? [staticPreviewRedirects] : []),
    sitemap({
      customPages: [`${siteUrl}${basePath === '/' ? '' : basePath.replace(/\/$/, '')}/careers`],
      filter: (page) => !sitemapExcludedPaths.has(new URL(page).pathname.replace(/\/$/, '') || '/'),
    }),
  ],
  prefetch: {
    prefetchAll: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
