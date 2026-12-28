// Guides are Markdown files in content/posts, read by the same parser the
// repository checks use. The slug carries the hub: food-scene/some-guide.
import { Marked } from 'marked';
import { readDocuments, slugOf, isPublished, isPost } from '../../scripts/lib/content.mjs';
import affiliate from '../../data/affiliate.json' with { type: 'json' };

const docs = (await readDocuments()).filter(isPublished);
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
      const rel = isAffiliate(href) ? ` rel="${affiliate.default_rel.join(' ')}"` : '';
      return `<a href="${esc(href)}"${rel}>${this.parser.parseInline(tokens)}</a>`;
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
export const render = (body) => md.parse(body.replace(/^\s*# .+\n/, ''));
export const longDate = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

// Question and answer pairs as they appear under "Frequently asked questions",
// so FAQ markup can never say more than the page does.
const plain = (h) => h.replace(/<[^>]+>/g, '').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
export const faqOf = (html) => {
  const part = html.split(/<h2 id="frequently-asked-questions">.*?<\/h2>/)[1]?.split('<h2')[0] ?? '';
  return [...part.matchAll(/<h3[^>]*>(.*?)<\/h3>\s*<p>(.*?)<\/p>/gs)].map((x) => [plain(x[1]), plain(x[2])]);
};
