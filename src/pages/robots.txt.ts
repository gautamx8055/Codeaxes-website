import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://www.codeaxes.com');
  const basePath = new URL(import.meta.env.BASE_URL, origin).pathname.replace(/\/?$/, '/');
  const sitemap = new URL('sitemap-index.xml', new URL(basePath, origin));
  const rules = `Allow: /\nDisallow: ${basePath}api/\nDisallow: ${basePath}admin/\nDisallow: ${basePath}private/\nDisallow: ${basePath}careers/role\nDisallow: ${basePath}404\nDisallow: ${basePath}kuroaxe/404`;
  const body = ['*', 'Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot'].map(agent => `User-agent: ${agent}\n${rules}`).join('\n\n') + `\n\nSitemap: ${sitemap.href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
};
