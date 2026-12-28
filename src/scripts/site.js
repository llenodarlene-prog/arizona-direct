const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } },
};

/* Menu */
{
  const b = $('.menu-open'), nav = $('#nav');
  const set = (open) => { b.setAttribute('aria-expanded', open); nav.classList.toggle('open', open); };
  b.addEventListener('click', () => set(b.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); b.focus(); } });
}

/* Search */
{
  const d = $('dialog.search'), q = $('#q'), out = $('.results', d), root = document.documentElement.dataset.root;
  let docs;
  const open = async () => {
    d.showModal(); q.focus();
    if (!docs) try { docs = await (await fetch(d.dataset.index)).json(); } catch { out.textContent = 'Search could not load. Check your connection and reopen it.'; return; }
    render();
  };
  const render = () => {
    if (!docs) return;
    const words = q.value.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
    const hits = !words.length ? docs.slice(0, 8) : docs
      .map((x) => ({ x, n: words.map((w) => { const s = w.length > 4 ? w.replace(/s$/, '') : w; return (x.t.toLowerCase().includes(s) ? 5 : 0) + (x.x.toLowerCase().includes(s) ? 1 : 0); }) }))
      .filter((r) => r.n.every(Boolean)).sort((a, b) => b.n.reduce((s, v) => s + v, 0) - a.n.reduce((s, v) => s + v, 0)).slice(0, 8).map((r) => r.x);
    out.replaceChildren(...(hits.length ? hits.map((h) => {
      const a = document.createElement('a'), b = document.createElement('b'), s = document.createElement('span');
      a.href = root + h.u.replace(/^\//, ''); b.textContent = h.t; s.textContent = h.x; a.append(b, s); return a;
    }) : [Object.assign(document.createElement('p'), { textContent: 'Nothing matches yet. Try a neighborhood, a service, or a season.' })]));
  };
  $('.search-open').addEventListener('click', open);
  q.addEventListener('input', render);
  q.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('a', out)?.click(); } });
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('a')) d.close(); });
  document.addEventListener('keydown', (e) => { if (e.key === '/' && !d.open && !e.target.closest('input,textarea,select')) { e.preventDefault(); open(); } });
}

/* Hero: one time of day drives every colour in the scene */
{
  const hero = $('[data-hero]');
  if (hero) {
    const keys = ['s1', 's2', 's3', 's4', 'sun', 'cloud', 'far', 'far2', 'mid', 'mid2', 'near', 'ground', 'front', 'city', 'city2', 'roof', 'wall', 'stone', 'rock', 'plant', 'plant2', 'edge', 'lit', 'glass2'];
    const looks = [
      [300, '#1E1A3A #3C2A55 #8A4465 #E08C82 #F2A58F #6B4566 #5A3A5C #6C4363 #46304F #573758 #3A2A46 #2E2340 #1F1933 #6A4660 #5A3C57 #452F4B #7A5468 #8C5F68 #5E4055 #2A2A3E #38344A #E79A8B #F7C98B #4A3654'],
      [420, '#4A3566 #9A4E6E #DE7F72 #F8C9A4 #FFDDB8 #F0A890 #8E5670 #A86876 #75465F #8E5768 #7C4B58 #6A4150 #472F44 #C79088 #AE7678 #7A4A58 #D9A690 #B98078 #A87268 #44504C #586256 #FFD9B4 #FBE0B8 #7A566A'],
      [750, '#174E80 #23669A #4A8FB4 #F2DCC0 #FFF3DC #C5DDE6 #8F6F84 #A98390 #A66F6C #BF8876 #C9977B #B98266 #8A5A50 #E9CDB9 #D3AE9E #9C5F55 #F1DAC6 #C79A82 #C08B73 #4C6B52 #6A8560 #FFF0DC #8FB4C4 #6F93A6'],
      [1000, '#33305F #7A3B62 #CE5A58 #F7BE8C #FFD9A6 #E88C76 #7A4462 #94546A #6E3A56 #8A4A5E #7E4553 #62384A #41293F #B87872 #9C6068 #6A3A4C #C98A7C #AA6E68 #94605C #38423F #4B544A #FFC49A #FFD79A #6A4458'],
      [1080, '#2B2147 #672B44 #C2414F #F6A27F #FFC79A #DB6A66 #5E3254 #7A3E5C #4F2A4A #6C3853 #4A2A42 #3B2440 #271B34 #7E4A5C #66394F #452839 #8E5560 #7C4A54 #6A414F #232B33 #343A40 #F5A184 #FFCF8A #513349'],
      [1170, '#17142F #362648 #672B44 #B5485A #E38A7A #5C3454 #3A2646 #4A2D4F #2E1F3C #3D2747 #271D36 #211930 #16122A #3E2A44 #33243C #251B32 #48304A #46303F #3A2A3C #151B26 #1F2632 #B5697A #FFCB7E #33263F'],
      [1320, '#0B0F2A #171638 #2A2148 #4B3158 #C9807C #2A2348 #1F1A38 #292143 #18152F #221C3C #15132A #120F26 #0C0B1E #251F3B #1D1932 #14122A #2C2542 #30283F #251F36 #0B1019 #131925 #7D6388 #FFC670 #1D1932'],
    ].map(([t, c]) => [t, c.split(' ').map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)))]);
    const notes = [
      [300, 'Before dawn. Summer trail plans work best with an early start, water, and a check of current conditions.'],
      [420, 'Morning. A good window for outdoor time and home-service visits. Confirm the arrival window.'],
      [630, 'Midday. Check shade, water, and sun exposure before you commit to an outdoor plan.'],
      [900, 'Afternoon. Keep an indoor alternative ready in summer, and allow extra drive time.'],
      [1035, 'Patio hour. Check shade, parking, and reservation rules before you book.'],
      [1170, 'After dark. Old Town has the greatest concentration of nightlife. Plan rideshare or valet first.'],
    ];
    const input = $('#hour'), clock = $('[data-clock]'), note = $('[data-hour-note]'), sun = $('.sun', hero), svg = $('.scene-art', hero);
    const X0 = 800, X1 = 1560, T0 = 300, T1 = 1320;
    const paint = (t) => {
      let i = 0; while (i < looks.length - 2 && looks[i + 1][0] < t) i++;
      const [ta, a] = looks[i], [tb, b] = looks[i + 1], k = (t - ta) / (tb - ta);
      keys.forEach((n, j) => hero.style.setProperty('--' + n, `rgb(${a[j].map((v, c) => Math.round(v + (b[j][c] - v) * k)).join(' ')})`));
      const x = X0 + ((t - T0) / (T1 - T0)) * (X1 - X0), p = (t - 345) / (1125 - 345);
      const y = 590 - Math.sin(Math.max(-0.15, Math.min(1.15, p)) * Math.PI) * 420;
      sun.style.transform = `translate(${x}px, ${y}px)`;
      const dark = Math.max(0, Math.min(1, (t - 1120) / 90)) + Math.max(0, Math.min(1, (400 - t) / 70)) * 0.7;
      hero.style.setProperty('--dark', Math.min(1, dark).toFixed(2));
      hero.style.setProperty('--glow', Math.max(0, Math.min(1, (t - 990) / 90, 1), (430 - t) / 60).toFixed(2));
    };
    const read = (t) => {
      const h = Math.floor(t / 60), text = `${h % 12 || 12}:${String(t % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
      clock.textContent = text; input.setAttribute('aria-valuetext', text);
      const n = notes.filter(([s]) => s <= t).pop()[1]; if (note.textContent !== n) note.textContent = n;
      input.style.setProperty('--at', `${((t - T0) / (T1 - T0)) * 100}%`);
    };
    let shown = +input.value, raf = 0;
    const go = (t) => {
      read(t); cancelAnimationFrame(raf);
      if (calm) { shown = t; paint(t); return; }
      const step = () => { shown += (t - shown) * 0.16; if (Math.abs(t - shown) < 1) shown = t; paint(shown); if (shown !== t) raf = requestAnimationFrame(step); };
      step();
    };
    input.addEventListener('input', () => go(+input.value));
    const drag = (e) => {
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
      input.value = T0 + ((p.x - X0) / (X1 - X0)) * (T1 - T0); go(+input.value);
    };
    svg.addEventListener('pointerdown', (e) => {
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
      if (p.x < X0 - 60) return;
      svg.setPointerCapture(e.pointerId); drag(e); svg.addEventListener('pointermove', drag);
    });
    for (const ev of ['pointerup', 'pointercancel']) svg.addEventListener(ev, () => svg.removeEventListener('pointermove', drag));
    read(shown);
    if (calm) paint(shown); else { paint(945); const end = shown; shown = 945; go(end); }
  }
}

/* Decision finder */
{
  const f = $('[data-finder]');
  if (f) {
    const data = JSON.parse($('script', f).textContent), root = document.documentElement.dataset.root, tail = $('[data-hub]', f).getAttribute('href').endsWith('index.html') ? 'index.html' : '';
    const what = $('#f-what'), where = $('#f-where'), when = $('#f-when');
    const fit = (s) => { const c = document.createElement('span'); c.className = 'ruler'; c.textContent = s.selectedOptions[0].textContent; s.after(c); s.style.width = `${c.offsetWidth}px`; c.remove(); };
    const update = () => {
      const w = data.what.find((x) => x.id === what.value);
      $('[data-verb]', f).textContent = w.verb;
      $('[data-checks]', f).replaceChildren(...w.checks.map((c) => Object.assign(document.createElement('li'), { textContent: c })));
      $('[data-where]', f).textContent = data.where.find((x) => x.id === where.value).check;
      $('[data-when]', f).textContent = data.when.find((x) => x.id === when.value).check;
      $('[data-nav]', f).textContent = w.nav; $('[data-hub]', f).href = `${root}${w.id}/${tail}`;
      const r = $('[data-record]', f); r.hidden = !w.record; if (w.record) { r.href = w.record.url; r.textContent = `Check ${w.record.label}`; }
      [what, where, when].forEach(fit);
    };
    f.addEventListener('change', update); document.fonts?.ready.then(update); update();
  }
}

/* South-to-north area strip */
$$('[data-areas]').forEach((el) => {
  const tabs = $$('[role=tab]', el), panels = $$('[role=tabpanel]', el), pin = $('.pin', el), beam = $('.beam', el), svg = $('svg', el);
  const at = [[95, 296, 0, 220], [320, 214, 220, 260], [600, 246, 480, 230], [806, 186, 710, 190], [1050, 66, 900, 300]];
  const pick = (i, focus) => {
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; });
    panels.forEach((p, j) => { p.hidden = i !== j; });
    const [x, y, bx, bw] = at[i];
    pin.style.transform = `translate(${x}px, ${y}px)`; beam.style.transform = `translateX(${bx}px) scaleX(${bw / 240})`;
    svg.style.setProperty('--shift', x / 1200);
    if (focus) { tabs[i].focus(); }
    const row = tabs[i].parentElement; row.scrollTo({ left: tabs[i].offsetLeft - row.clientWidth / 2 + tabs[i].offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(i));
    t.addEventListener('keydown', (e) => { const n = { ArrowRight: (i + 1) % 5, ArrowLeft: (i + 4) % 5, Home: 0, End: 4 }[e.key]; if (n !== undefined) { e.preventDefault(); pick(n, true); } });
  });
  svg.addEventListener('click', (e) => { const x = new DOMPoint(e.clientX, 0).matrixTransform(svg.getScreenCTM().inverse()).x; pick(Math.max(0, at.findLastIndex((a) => x >= a[2]))); });
  const fromHash = () => { const i = panels.findIndex((p) => `#${p.id}` === location.hash); if (i >= 0) { pick(i); el.scrollIntoView(); return true; } };
  addEventListener('hashchange', fromHash);
  if (!fromHash()) pick(1);
});

/* Year chart */
{
  const y = $('[data-year]');
  if (y) {
    const bars = $$('.bars button', y);
    const show = (b) => {
      bars.forEach((x) => x.setAttribute('aria-pressed', x === b));
      $('.year-m', y).textContent = b.dataset.m; $('.year-hi b', y).textContent = `${b.dataset.hi}°`; $('.year-hi i', y).textContent = `${b.dataset.lo}°`; $('.year-note', y).textContent = b.dataset.note;
    };
    bars.forEach((b) => { b.addEventListener('click', () => show(b)); b.addEventListener('focus', () => show(b)); b.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && show(b)); });
    show(bars[new Date().getMonth()]);
  }
}

/* Section index preview */
{
  const list = $('[data-index-list]');
  if (list) {
    const art = $$('.index-art > div', list);
    $$('a', list).forEach((a) => ['pointerenter', 'focus'].forEach((ev) => a.addEventListener(ev, () => art.forEach((d, i) => d.classList.toggle('on', i === +a.dataset.i)))));
  }
}

/* Checklists */
$$('[data-checklist]').forEach((el) => {
  const key = `azd-check-${el.dataset.checklist}`, boxes = $$('input', el), saved = store.get(key) ?? [];
  const tally = () => { $('[data-n]', el).textContent = boxes.filter((b) => b.checked).length; };
  boxes.forEach((b) => { b.checked = saved.includes(b.id); b.addEventListener('change', () => { store.set(key, boxes.filter((x) => x.checked).map((x) => x.id)); tally(); }); });
  $('[data-clear]', el).addEventListener('click', () => { boxes.forEach((b) => { b.checked = false; }); store.set(key, []); tally(); });
  const copy = $('[data-copy]', el), label = copy.textContent;
  copy.addEventListener('click', async () => {
    const text = [el.dataset.title, ...boxes.map((b) => `[${b.checked ? 'x' : ' '}] ${b.nextElementSibling.textContent}`)].join('\n');
    try { await navigator.clipboard.writeText(text); copy.textContent = 'Copied'; } catch { copy.textContent = 'Copy was blocked'; }
    setTimeout(() => { copy.textContent = label; }, 2000);
  });
  tally();
});

/* Contact: open the reason named in the hash, and copy an outline */
{
  const c = $('[data-contact]');
  if (c) {
    const open = () => { const d = $$('details', c).find((x) => `#${x.id}` === location.hash); if (d) { d.open = true; d.scrollIntoView(); } };
    open(); addEventListener('hashchange', open);
    c.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-copy-draft]'); if (!b) return;
      const d = b.closest('details'), label = b.textContent;
      try { await navigator.clipboard.writeText(`${$('h3', d).textContent}\n\n${$('pre', d).textContent}`); b.textContent = 'Copied'; } catch { b.textContent = 'Copy was blocked'; }
      setTimeout(() => { b.textContent = label; }, 2000);
    });
  }
}

/* Newsletter. Rendered only when data/site.json names an endpoint. */
$$('form[data-form]').forEach((f) => {
  const status = $('.status', f), button = $('button', f), email = $('input', f);
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!email.checkValidity()) { status.textContent = 'Please enter a valid email address.'; email.focus(); return; }
    button.disabled = true; status.textContent = 'Sending…';
    try {
      const r = await fetch(f.dataset.endpoint, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(r.status);
      f.reset(); status.textContent = 'You are signed up.';
    } catch { status.textContent = 'That did not go through. Please try again.'; }
    button.disabled = false;
  });
});

/* Table of contents */
{
  const toc = $('[data-toc]');
  if (toc) {
    const links = $$('a', toc);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.toggleAttribute('data-on', a.getAttribute('href') === `#${e.target.id}`)); }), { rootMargin: '-20% 0px -70%' });
    $$('.doc-body > section, .guide-body > h2').forEach((s) => io.observe(s));
  }
}
