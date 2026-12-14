<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application architecture
- Keep Legold's public pages as separate TanStack Start file routes with shared content components so navigation, pricing and service information remain consistent.

## Motion
- Animations are CSS in `src/styles.css` plus `ScrollReveal` (`src/components/legold/scroll-reveal.tsx`), rendered once at the end of each page, never in `__root.tsx`, and with no animation library. Why: the root effect runs before the page hydrates in the editor preview (hydration mismatch), and the Hostinger bundle must stay small.

## Hosting
- `npm run build` runs `vite.static.config.ts`: a client-only single-page build into `dist` from `static/index.html` and `src/spa-entry.tsx`, with `static/` as the Vite root so `dist/index.html` is emitted directly and never moved after the build; `vite.config.ts` is only for the Lovable editor preview. Never add prerendering or SPA-shell prerendering to the build. Why: Hostinger's build cannot reach a local server (ECONNREFUSED), and both need one.
- `public/.htaccess` sends every unknown address to `/index.html`; keep that fallback. Why: page routes exist only in the browser on Hostinger.
- `src/routeTree.gen.ts` stays committed and the static build has no router plugin. Why: the editor's dev server regenerates it; the static build only reads it.
- Do not add server functions, server routes or Lovable CDN asset pointers (`*.asset.json`); keep images as files in `src/assets`. Why: `/__l5e/...` URLs and server code only work on Lovable hosting.
- Keep `.npmrc` (`legacy-peer-deps=true`) and commit no lockfile. Why: npm 10 crashes on the `overrides` entry without that setting ("reading 'edgesOut'").
- `.github/workflows/deploy-hostinger.yml` publishes `dist` to the `hostinger` branch.
- Keep `trailingSlash: "preserve"` in src/router.tsx. Why: `/page/` and `/page` must both open without a redirect loop.
- `server/index.mjs` is a dependency-free Node static server for `dist` (index.html fallback), copied by the build to `dist/server/index.mjs`; keep it built-in-modules only and never add app logic to it. Why: Hostinger's Node.js app hosting needs an entry file, while the site itself stays static.
- The sitemap is the hand-kept static file `public/sitemap.xml` (no `<lastmod>`), styled for people by `public/sitemap.css` (CSS, not XSLT: Chrome no longer runs XSLT); add or remove a `<url>` there whenever a public page route is added, renamed or removed. Why: a sitemap server route cannot run on Hostinger's static hosting.
