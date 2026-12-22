import { site } from '../data/site';
export const GET = () => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', '/sumber/'].map((p) => `<url><loc>${site.url}${p}</loc><lastmod>${site.lastUpdated}</lastmod></url>`).join('')}</urlset>\n`,
  { headers: { 'Content-Type': 'application/xml' } });
