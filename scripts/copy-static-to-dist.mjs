// Runs after `vite build`. The prerendered static site is written to dist/client;
// this copies it to the top of dist/ so hosts that publish "dist" (Hostinger) serve it directly.
// dist/client and dist/server are left in place for the other deployment paths.
import { cpSync, existsSync } from "node:fs";

const source = "dist/client";
if (!existsSync(`${source}/index.html`)) {
  console.error(`[copy-static-to-dist] ${source}/index.html is missing — the static build did not complete.`);
  process.exit(1);
}
cpSync(source, "dist", { recursive: true });
console.log("[copy-static-to-dist] Static site copied to dist/");
