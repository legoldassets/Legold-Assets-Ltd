// Static, client-only build used by `npm run build` (Hostinger shared hosting).
// It renders nothing at build time: no server, no prerender pass and no network requests.
// Output: dist/ with index.html written directly at its top (dist/index.html); public/.htaccess sends every page address to it.
// vite.config.ts stays as the config for the Lovable editor preview (`vite dev`).
import { copyFileSync, mkdirSync } from "node:fs";
import path from "node:path";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const root = import.meta.dirname;
const outDir = path.resolve(root, "dist");

const templateDir = path.resolve(root, "static");

// Hostinger's Node.js app hosting may look for the entry file inside the output folder.
function copyServerEntry(): Plugin {
  return {
    name: "legold-copy-server-entry",
    closeBundle() {
      mkdirSync(path.join(outDir, "server"), { recursive: true });
      copyFileSync(path.join(root, "server/index.mjs"), path.join(outDir, "server/index.mjs"));
    },
  };
}

export default defineConfig({
  // static/ is the build root, so its index.html is written straight to dist/index.html
  // (nothing is moved after the build). The editor's dev server never serves that folder.
  root: templateDir,
  publicDir: path.resolve(root, "public"),
  base: "/",
  plugins: [react(), tailwindcss(), copyServerEntry()],
  resolve: {
    alias: { "@": path.resolve(root, "src") },
  },
  build: {
    outDir,
    emptyOutDir: true,
    rollupOptions: { input: path.resolve(templateDir, "index.html") },
  },
});
