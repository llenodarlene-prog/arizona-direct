import { site } from '../data/site.mjs';
import { hubs } from '../data/categories.mjs';
import { published, url } from '../data/guides.mjs';
import { authors } from '../data/authors.mjs';

const paths = ['/', ...hubs.map((h) => `/${h.slug}/`), '/about/', '/contact/', '/editorial-standards/', '/affiliate-disclosure/', '/privacy/', ...authors.map((a) => `/authors/${a.slug}/`), ...published.map(url)];
export const GET = () => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${site.url}${p}</loc></url>\n`).join('')}</urlset>\n`,
  { headers: { 'Content-Type': 'application/xml' } });
