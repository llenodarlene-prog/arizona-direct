import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const production = process.env.BUILD_ENV === 'production';
const pages = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => ({ f, html: readFileSync(join('dist', f), 'utf8') }));
const expected = ['', 'about', 'food-scene', 'real-estate', 'home-living', 'wellness-beauty', 'things-to-do', 'local-services', 'business-professionals', 'places', 'contact', 'editorial-standards', 'affiliate-disclosure', 'privacy'];
const attr = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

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
