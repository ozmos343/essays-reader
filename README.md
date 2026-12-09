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

    vercel deploy --prod --yes --scope ${VERCEL_SCOPE:-ozmos}

a fresh clone needs `vercel link` first (the `.vercel/` linkage is
per-machine state and is not committed). then point the subdomain at the
project (porkbun CNAME to the per-domain `vercel-dns-017.com` target).

## config

one shared site config, `assets/shared/js/site-config.js`, holds the
three values that tie this site to oz's setup — a fork changes them
there and nowhere else:

- `themeKey` — the localStorage key the theme toggle and the head
  bootstrap use. default `"casuconsulto-theme"`, shared with the other
  explorer/reader sites so the theme choice follows the reader across
  them. the toggle also honors a `data-storage-key` attribute on its
  `<script>` tag and `window.DIRECTION04_THEME_KEY`, in that order,
  before `SITE_CONFIG.themeKey`. (`essays-ground`, the pale-grey ground
  toggle, is a separate site-specific key and stays as-is.)
- `hubUrl` — the projects hub the `← all projects` link points at.
  default `https://casuconsulto.click`. the static link in the html
  carries the default so no-JS clients still get it. the build asserts
  every page carries the hub link.
- `siteUrl` — this site's own canonical url, used in the og tags.
  default `https://essays.casuconsulto.click`.

build-time overrides (env vars read by `build_static.js`, defaulting to
the live values above):

- `HUB_URL` — hub link + `og:site_name` in the index and every essay
  page.
- `ESSAYS_SITE_URL` — `og:url` / `og:image` / `twitter:image` in the
  index and every essay page.

rebuild after changing either: `node build_static.js` (regenerates
`index.html` + `essays/*.html` from `template.html`). with neither var
set the build is a no-op for urls.

`VERCEL_SCOPE` — the vercel scope in the deploy line above
(default `ozmos`).
