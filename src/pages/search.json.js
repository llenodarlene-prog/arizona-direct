import { hubs } from '../data/categories.mjs';
import { areas, nearby } from '../data/areas.mjs';
const doc = (t, u, x) => ({ t, u, x });
import { published, url } from '../data/guides.mjs';
export const GET = () => new Response(JSON.stringify([
  ...published.map((g) => doc(g.meta.title, url(g), g.meta.description)),
  ...hubs.map((h) => doc(h.nav, `/${h.slug}/`, `${h.teaser} ${h.intro} ${(h.starts?.items ?? []).flat().join(' ')} ${(h.story?.p ?? []).join(' ')}`)),
  ...hubs.map((h) => doc(h.question, `/${h.slug}/#main`, h.answer)),
  ...hubs.map((h) => doc(`${h.nav}: what to check`, `/${h.slug}/#checks`, h.checks.join('. '))),
  ...areas.map((a) => doc(a.name, `/places/#area-${a.id}`, a.text)),
  ...nearby.map((a) => doc(a.name.replace(/^the /, ''), '/places/#checks', a.check)),
  doc('Heat and monsoon by month', '/#conditions', 'Weather, temperature, summer, winter, storms, and what each month changes in Arizona.'),
  doc('About Arizona Direct', '/about/', 'Research process, geographic rules, independence, revenue, and corrections.'),
  doc('Darlene Aberin', '/authors/darlene-aberin/', 'Writer and editor of Arizona Direct. Background, method, and contact details.'),
  doc('Contact Us', '/contact/', 'Suggest a guide, report a correction, share an update, or send a business inquiry.'),
  doc('Editorial Standards', '/editorial-standards/', 'Sources, verification labels, reviews, prices, corrections, and artificial intelligence.'),
  doc('Affiliate Disclosure', '/affiliate-disclosure/', 'Commissions, sponsored content, and editorial independence.'),
  doc('Privacy Policy', '/privacy/', 'Cookies, data retention, privacy choices, and requests.'),
]), { headers: { 'Content-Type': 'application/json' } });
