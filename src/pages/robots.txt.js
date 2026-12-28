import { site, isProduction } from '../data/site.mjs';
export const GET = () => new Response(isProduction ? `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
