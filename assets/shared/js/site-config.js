/* site-config.js — one shared site config for this site.
   a fork changes the three values below and nothing else is
   site-specific:
     themeKey — the localStorage key the theme toggle + the head
                bootstrap use (was hardcoded "casuconsulto-theme").
                ("essays-ground", the pale-grey ground toggle, is a
                separate site-specific key and stays as-is.)
     hubUrl   — the projects hub this site links back to
                (https://casuconsulto.click). the static hub link in
                the html carries the default so no-JS clients still
                get it; build_static.js takes HUB_URL at build time
                and stamps it into generated pages.
     siteUrl  — this site's own canonical url (og tags). the build
                takes ESSAYS_SITE_URL at build time.
                default https://essays.casuconsulto.click.
   pages may set window.SITE_CONFIG before loading this file to
   override any value; otherwise the defaults below apply. */
(function () {
  var defaults = {
    themeKey: "casuconsulto-theme",
    hubUrl: "https://casuconsulto.click",
    siteUrl: "https://essays.casuconsulto.click"
  };
  var cfg = window.SITE_CONFIG || {};
  window.SITE_CONFIG = {
    themeKey: cfg.themeKey || defaults.themeKey,
    hubUrl: cfg.hubUrl || defaults.hubUrl,
    siteUrl: cfg.siteUrl || defaults.siteUrl
  };
})();
