// Guides are Markdown files in content/posts, read by the same parser the
// repository checks use. The slug carries the hub: food-scene/some-guide.
import { Marked } from 'marked';
import { readDocuments, slugOf, isPublished, isPost } from '../../scripts/lib/content.mjs';
import { brands } from './brands.mjs';
import { sources } from './sources.mjs';
import affiliate from '../../data/affiliate.json' with { type: 'json' };

const all = await readDocuments();
const docs = all.filter(isPublished);
// Links to a guide that is still scheduled read as plain text until it is live.
const waiting = new Set(all.filter((d) => isPost(d) && !isPublished(d)).map(slugOf));
export const published = docs.filter(isPost).sort((a, b) => String(b.meta.published).localeCompare(String(a.meta.published)));
export const page = (id) => docs.find((d) => !isPost(d) && d.meta.id === id);
export const url = slugOf;
export const inHub = (hub) => published.filter((d) => d.meta.category === hub);
export const PER_PAGE = 12;

const merchants = affiliate.merchants.map((m) => String(m.domain || '').toLowerCase()).filter(Boolean);
export const isAffiliate = (href) => {
  try {
    const h = new URL(href).hostname.toLowerCase().replace(/^www\./, '');
    return merchants.some((d) => h === d || h.endsWith(`.${d}`));
  } catch { return false; }
};
const esc = (s) => String(s).replace(/&(?!\w+;|#\d+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
export const slugify = (s) => s.toLowerCase().replace(/<[^>]+>|&\w+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const md = new Marked({
  renderer: {
    link({ href, tokens }) {
      if (waiting.has(href.split('#')[0])) return this.parser.parseInline(tokens);
      const rel = isAffiliate(href) ? ` rel="${affiliate.default_rel.join(' ')}"` : '';
      return `<a href="${esc(href)}"${rel}>${this.parser.parseInline(tokens)}</a>`;
    },
    image({ href, text }) {
      if (href.startsWith('source:')) {
        const src = sources[href.slice(7)];
        if (!src) throw new Error(`Guide image ${href} is not in src/data/sources.mjs`);
        const day = new Date(`${src.taken}T00:00:00Z`).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
        return `<figure class="source-shot"><img src="/sources/${href.slice(7)}.webp" alt="${esc(text)}" width="${src.width}" height="${src.height}" loading="lazy" decoding="async"><figcaption>Screenshot of <a href="${esc(src.url)}">${esc(src.name)}</a>, taken ${day}.${src.note ? ` ${esc(src.note)}` : ''}</figcaption></figure>`;
      }
      const shot = brands[href.replace('brand:', '')];
      if (!href.startsWith('brand:') || !shot) throw new Error(`Guide image ${href} is not in src/data/brands.mjs`);
      const [license, terms] = shot.license;
      const credit = `Photo by <a href="${esc(shot.photo)}">${esc(shot.by)}</a>, ${terms ? `<a href="${terms}">${license}</a>` : license}. Cropped.`;
      return `<figure class="brand-shot"><img src="/brands/${href.slice(6)}.webp" alt="${esc(text)}" width="1000" height="625" loading="lazy" decoding="async"><figcaption><a href="${esc(shot.url)}">${esc(shot.name)}</a>${shot.note ? ` ${esc(shot.note)}` : ''}. <small class="photo-credit">${credit}</small></figcaption></figure>`;
    },
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      return `<h${depth} id="${slugify(text)}">${text}</h${depth}>`;
    },
    table(token) {
      const row = (cells, tag) => `<tr>${cells.map((c) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join('')}</tr>`;
      return `<div class="scroll"><table><thead>${row(token.header, 'th')}</thead><tbody>${token.rows.map((r) => row(r, 'td')).join('')}</tbody></table></div>`;
    },
  },
});
// The page template prints the H1, so a leading "# Title" is dropped.
// The first paragraph is the direct answer. A list under "**At a glance**" becomes a panel.
export const render = (body) => md.parse(body.replace(/^\s*# .+\n/, ''))
  .replace(/<p>(<figure.*?<\/figure>)<\/p>/gs, '$1')
  .replace('<p>', '<p class="guide-lead">')
  .replace(/<p><strong>At a glance<\/strong><\/p>\s*(<ul>.*?<\/ul>)/s, '<section class="glance" aria-labelledby="glance"><p id="glance">At a glance</p>$1</section>');
// Outside pages a guide links to, in reading order. Paid links and photo credits are not sources.
export const sourcesOf = (html) => {
  const seen = new Map();
  for (const [, href, text] of html.replace(/<small class="photo-credit">.*?<\/small>/gs, '').matchAll(/<a href="(https:[^"]+)"[^>]*>(.*?)<\/a>/g)) {
    const url = href.replace(/&amp;/g, '&');
    if (!seen.has(url) && !isAffiliate(url)) seen.set(url, { url, name: plain(text).replace(/^./, (c) => c.toUpperCase()), site: new URL(url).hostname.replace(/^www\./, '') });
  }
  return [...seen.values()];
};
export const longDate = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

// Question and answer pairs as they appear under "Frequently asked questions",
// so FAQ markup can never say more than the page does.
const plain = (h) => h.replace(/<[^>]+>/g, '').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
export const faqOf = (html) => {
  const part = html.split(/<h2 id="frequently-asked-questions">.*?<\/h2>/)[1]?.split('<h2')[0] ?? '';
  return [...part.matchAll(/<h3[^>]*>(.*?)<\/h3>\s*<p>(.*?)<\/p>/gs)].map((x) => [plain(x[1]), plain(x[2])]);
};
