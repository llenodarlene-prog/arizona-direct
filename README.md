# Arizona Direct

Arizona Choices Verified.

This repository holds the Arizona Direct site, a static Astro build, and follows a protected `feature → staging → main` release flow.

## Work on it

Node 22.23.4 or newer.

```bash
npm ci
npm run dev
```

`npm run verify` is the check that every pull request must pass. `npm run release:check` lists what still blocks production.

## Where things live

| To change | Edit |
|---|---|
| Guides | `content/posts/` (front matter is described in `content/posts/README.txt`) |
| Category hub and places copy | `src/data/categories.mjs` |
| Areas, menu labels, monthly weather normals | `src/data/areas.mjs`, `labels.mjs`, `climate.mjs` |
| Home, About, Contact, policies | `src/pages/` |
| Affiliate disclosure | `content/pages/affiliate-disclosure.md` |
| Publisher, contact email, launch status | `data/site.json` |
| Colors, type and layout | `src/styles/site.css` |

Every build except production is marked noindex. See `docs/DEPLOYMENT.md` for releases.
