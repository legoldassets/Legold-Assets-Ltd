// Static, client-only build used by `npm run build` (Hostinger shared hosting).
// It renders nothing at build time: no server, no prerender pass and no network requests.
// Output: dist/ with index.html at its top; public/.htaccess sends every page address to it.
// vite.config.ts stays as the config for the Lovable editor preview (`vite dev`).
import { copyFileSync, mkdirSync, renameSync, rmSync } from "node:fs";
import path from "node:path";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const root = import.meta.dirname;
const outDir = path.resolve(root, "dist");

// The page template lives in static/ so the editor's dev server never serves it;
// after the build it is moved from dist/static/index.html to dist/index.html.
function moveIndexToTop(): Plugin {
  return {
    name: "legold-move-index-to-top",
    closeBundle() {
      renameSync(path.join(outDir, "static/index.html"), path.join(outDir, "index.html"));
      rmSync(path.join(outDir, "static"), { recursive: true, force: true });
      // Hostinger's Node.js app hosting may look for the entry file inside the output folder.
      mkdirSync(path.join(outDir, "server"), { recursive: true });
      copyFileSync(path.join(root, "server/index.mjs"), path.join(outDir, "server/index.mjs"));
    },
  };
}

export default defineConfig({
  root,
  base: "/",
  plugins: [react(), tailwindcss(), moveIndexToTop()],
  resolve: {
    alias: { "@": path.resolve(root, "src") },
  },
  build: {
    outDir,
    emptyOutDir: true,
    rollupOptions: { input: path.resolve(root, "static/index.html") },
  },
});
