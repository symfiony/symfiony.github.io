import { site } from '../data/site';
import { langs, home, sourcesPath } from '../i18n/lang';
export const GET = () => {
  const urls = [home, sourcesPath].flatMap((path) => langs.map((x) => `<url><loc>${site.url}${path(x)}</loc><lastmod>${site.lastUpdated}</lastmod>${langs.map((y) => `<xhtml:link rel="alternate" hreflang="${y}" href="${site.url}${path(y)}"/>`).join('')}</url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
