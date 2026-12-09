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

## Hosting
- All public pages are prerendered (`pages` in vite.config.ts) and `.github/workflows/deploy-hostinger.yml` publishes `dist/client` to the `hostinger` branch for Hostinger's Git deployment; add every new page to `pages` and to the workflow's file check. Why: Hostinger serves plain files, so a page that is not prerendered 404s there.
- Do not add server functions, server routes or Lovable CDN asset pointers (`*.asset.json`); keep images as files in `src/assets`. Why: `/__l5e/...` URLs and server code only work on Lovable hosting.
- The project installs and builds with npm on Hostinger: keep `.npmrc` (`legacy-peer-deps=true`), commit no lockfile, and keep the `postbuild` script that copies `dist/client` to the top of `dist`. Why: npm 10 crashes on the `overrides` entry without that setting ("reading 'edgesOut'"), and Hostinger publishes the `dist` folder.
- Keep `trailingSlash: "preserve"` in src/router.tsx. Why: file hosts serve `/page/`, and redirecting it back loops.
