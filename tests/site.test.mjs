import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { readDocuments, isPublished, isPost } from '../scripts/lib/content.mjs';

const production = process.env.BUILD_ENV === 'production';
const pages = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => ({ f, html: readFileSync(join('dist', f), 'utf8') }));
const expected = ['', 'about', 'food-scene', 'real-estate', 'home-living', 'wellness-beauty', 'things-to-do', 'local-services', 'business-professionals', 'places', 'contact', 'editorial-standards', 'affiliate-disclosure', 'privacy', 'authors/darlene-aberin'];
const attr = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

const docs = await readDocuments();

test('every page in the copy document is built', () => {
  for (const p of expected) assert.ok(existsSync(join('dist', p, 'index.html')), p || 'home');
});

test('titles, descriptions, canonicals and H1s', () => {
  const titles = new Set();
  for (const { f, html } of pages) {
    const [title] = attr(html, /<title>([^<]+)<\/title>/g);
    assert.ok(title && !titles.has(title), `${f} title`); titles.add(title);
    assert.match(html, /<meta name="description" content="[^"]{20,}"/, `${f} description`);
    assert.match(html, /<link rel="canonical" href="https:\/\/[^"]+\/"/, `${f} canonical`);
    assert.equal(attr(html, /<(h1)[\s>]/g).length, 1, `${f} h1`);
  }
});

test('only production builds are indexable', () => {
  for (const { f, html } of pages) assert.ok(html.includes(`<meta name="robots" content="${production ? 'index,follow' : 'noindex,nofollow,noarchive'}"`), f);
  assert.match(readFileSync('dist/robots.txt', 'utf8'), production ? /Allow: \// : /Disallow: \//);
  const manifest = JSON.parse(readFileSync('dist/build-manifest.json', 'utf8'));
  assert.equal(manifest.indexable, production);
});

test('compensated links keep a sponsored token', () => {
  const { merchants } = JSON.parse(readFileSync('data/affiliate.json', 'utf8'));
  for (const { f, html } of pages) for (const [tag, href] of html.matchAll(/<a [^>]*href="(https:[^"]+)"[^>]*>/g)) {
    const paid = merchants.some((m) => new URL(href).hostname.endsWith(m.domain));
    assert.equal(/rel="[^"]*sponsored/.test(tag), paid, `${f} -> ${href}`);
  }
});

test('internal links and anchors resolve', () => {
  const search = JSON.parse(readFileSync('dist/search.json', 'utf8')).map((d) => ['search.json', d.u]);
  const links = pages.flatMap(({ f, html }) => attr(html, /href="([/#][^"]*)"/g).map((h) => [f, h]));
  for (const [f, href] of [...links, ...search]) {
    const u = new URL(href, `https://x/${f.replace(/index\.html$/, '')}`);
    const file = join('dist', u.pathname.endsWith('/') ? `${u.pathname}index.html` : u.pathname);
    assert.ok(existsSync(file), `${f} -> ${href}`);
    if (u.hash) assert.ok(readFileSync(file, 'utf8').includes(`id="${u.hash.slice(1)}"`), `${f} -> ${href}`);
  }
});

test('ids are unique and structured data parses', () => {
  for (const { f, html } of pages) {
    const ids = attr(html, /\sid="([^"]+)"/g);
    assert.deepEqual(ids.filter((x, i) => ids.indexOf(x) !== i), [], `${f} duplicate ids`);
    for (const j of attr(html, /<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(j);
  }
});

test('internal publishing notes and em dashes stay out of the pages', () => {
  for (const { f, html } of pages) assert.doesNotMatch(html, /Publisher note|qualified counsel|Launch Priorities|—/, f);
});

test('guides carry their author, a stock photo caption and matching FAQ markup', () => {
  const guides = docs.filter((d) => isPost(d) && isPublished(d)).map((d) => readFileSync(d.file, 'utf8'));
  for (const t of guides) {
    const slug = t.match(/^slug: (.+)$/m)[1];
    const html = readFileSync(join('dist', slug, 'index.html'), 'utf8');
    assert.match(html, /<a href="\/authors\/[a-z-]+\/" rel="author">/, `${slug} byline`);
    if (/^image: \/photos\//m.test(t)) assert.match(html, /<figcaption>Photo: [^<]*Pexels\. Stock image/, `${slug} credit`);
    const graph = JSON.parse(attr(html, /<script type="application\/ld\+json">(.*?)<\/script>/gs)[0])['@graph'];
    const faq = graph.find((x) => x['@type'] === 'FAQPage');
    const asked = (t.split('## Frequently asked questions')[1] ?? '').match(/^### .+$/gm) ?? [];
    assert.deepEqual((faq?.mainEntity ?? []).map((q) => q.name), asked.map((q) => q.slice(4)), `${slug} FAQ`);
    assert.ok(graph.some((x) => x['@type'] === 'Person' && x.url), `${slug} author entity`);
    const article = graph.find((x) => x['@type'] === 'Article');
    const listed = [...(html.match(/<section class="sources".*?<\/section>/s)?.[0] ?? '').matchAll(/<a href="([^"]+)"/g)].map((x) => x[1].replace(/&(amp|#38);/g, '&'));
    assert.ok(listed.length, `${slug} sources`);
    assert.deepEqual((article.citation ?? []).map((c) => c.url), listed, `${slug} citations match the visible list`);
    assert.match(html, /<p class="guide-lead">/, `${slug} direct answer`);
    assert.equal(html.includes('class="glance"'), t.includes('**At a glance**'), `${slug} glance panel`);
    for (const s of article.speakable.cssSelector) assert.ok(html.includes(`class="${s.slice(1)}"`), `${slug} speakable ${s}`);
    assert.equal(html.includes('class="paid"') || html.includes('class="disclose"'), /^(sponsored|affiliate): true$/m.test(t), `${slug} disclosure`);
  }
});

test('scheduled guides wait for their date on the live site and preview on staging', () => {
  const preview = process.env.BUILD_ENV === 'staging';
  const scheduled = docs.filter((d) => isPost(d) && d.meta.status === 'published' && String(d.meta.published) > (process.env.PUBLISH_DATE || new Date().toISOString().slice(0, 10)));
  const search = readFileSync('dist/search.json', 'utf8');
  const map = readFileSync('dist/sitemap.xml', 'utf8');
  for (const { meta } of scheduled) {
    assert.equal(existsSync(join('dist', meta.slug, 'index.html')), preview, `${meta.slug} page`);
    if (!preview) for (const [where, text] of [['search', search], ['sitemap', map], ...pages.map((p) => [p.f, p.html])]) assert.ok(!text.includes(`/${meta.slug}/`), `${where} mentions ${meta.slug} early`);
  }
});

test('guides waiting for review never reach the live site, even after their date', () => {
  const preview = process.env.BUILD_ENV === 'staging';
  const held = docs.filter((d) => isPost(d) && String(d.meta.review_pending) === 'true');
  for (const doc of held) assert.equal(existsSync(join('dist', doc.meta.slug, 'index.html')), preview, `${doc.meta.slug} page`);
  const post = (extra) => ({ file: 'content/posts/x.md', meta: { status: 'published', published: '2026-01-01', ...extra } });
  assert.equal(isPublished(post({ review_pending: true })), preview);
  assert.equal(isPublished(post({})), true);
});

test('brand and place photos are credited, described and in the build', () => {
  for (const { f, html } of pages) for (const [fig, src, alt] of html.matchAll(/<figure class="brand-shot"><img src="([^"]+)" alt="([^"]*)".*?<\/figure>/gs)) {
    assert.ok(existsSync(join('dist', src)), `${f} -> ${src}`);
    assert.ok(alt.length > 15, `${f} ${src} alt text`);
    assert.match(fig, /<figcaption><a href="https:[^"]+">[^<]+<\/a>[^<]*\. <small class="photo-credit">Photo by <a href="https:[^"]+">[^<]+<\/a>, (public domain|<a href="https:\/\/creativecommons\.org\/licenses\/by(-sa)?\/\d\.\d\/">CC BY(-SA)? \d\.\d<\/a>)\./, `${f} ${src} credit`);
    assert.doesNotMatch(fig, /screenshot/i, `${f} ${src} shows the place, not its website`);
  }
});

test('source screenshots are labelled, dated, linked and in the build', () => {
  for (const { f, html } of pages) for (const [fig, src, alt] of html.matchAll(/<figure class="source-shot"><img src="([^"]+)" alt="([^"]*)".*?<\/figure>/gs)) {
    assert.ok(existsSync(join('dist', src)), `${f} -> ${src}`);
    assert.ok(alt.length > 15, `${f} ${src} alt text`);
    assert.match(fig, /<figcaption>Screenshot of <a href="https:[^"]+">[^<]+<\/a>, taken [A-Z][a-z]+ \d{1,2}, \d{4}\./, `${f} ${src} caption`);
  }
});

test('every photo a page asks for is in the build', () => {
  for (const { f, html } of pages) for (const src of html.matchAll(/\/photos\/[\w-]+\.webp/g)) assert.ok(existsSync(join('dist', src[0])), `${f} -> ${src[0]}`);
});

test('server rules ship with the build', () => {
  const rules = readFileSync('dist/.htaccess', 'utf8');
  assert.match(rules, /^ErrorDocument 404 \/404\.html$/m);
  assert.match(rules, /\^www\\\.arizonadirect\\\.org\$/);
  assert.match(rules, /RewriteRule \^ https:\/\/arizonadirect\.org%\{REQUEST_URI\} \[R=301,/);
});
