# essays reader

a reader for oz's essays — 23 essays, 44,802 words. one real file per essay,
readable with javascript disabled (no-js rule: every page holds just that
essay, never the whole collection).

live: https://essays.casuconsulto.click

## files
- `index.html` — the reader
- `essays/` — one page per essay
- `build_static.js` — the static-page generator

## deploy

static site, no build step. from this directory:

    vercel deploy --prod --yes --scope ozmos

a fresh clone needs `vercel link` first (the `.vercel/` linkage is
per-machine state and is not committed). then point the subdomain at the
project (porkbun CNAME to the per-domain `vercel-dns-017.com` target).
