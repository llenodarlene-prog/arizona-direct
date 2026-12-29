import { site, env, isProduction } from '../data/site.mjs';
import { published } from '../data/guides.mjs';
export const GET = () => new Response(JSON.stringify({ site: site.name, environment: env, indexable: isProduction, base: site.url, guides: published.length }, null, 2).replace(/": /g, '": '));
