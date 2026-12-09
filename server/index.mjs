// Tiny static file server for Hostinger's Node.js app hosting (entry file: server/index.mjs).
// Built-in modules only. It serves the static site that `npm run build` writes into dist/,
// and answers every address that is not a file with index.html so page routes survive a refresh.
import { createReadStream, existsSync } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

// The build also copies this file to dist/server/index.mjs, so it may run from the project
// (site in ../dist) or from inside the published folder (site in ..).
const siteRoot =
  [path.resolve(here, "../dist"), path.resolve(process.cwd(), "dist"), path.resolve(here, "..")].find(
    (dir) => existsSync(path.join(dir, "index.html")),
  ) ?? path.resolve(here, "../dist");
const indexFile = path.join(siteRoot, "index.html");

const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || "0.0.0.0";

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".eot": "application/vnd.ms-fontobject",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".pdf": "application/pdf",
};

async function findFile(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return null;
  }
  if (decoded.includes("\0")) return null;
  const segments = decoded.split("/").filter(Boolean);
  // Hidden files (.htaccess, .git) and this server's own folder are never served.
  if (segments.some((s) => s.startsWith(".")) || segments[0] === "server") return null;

  const filePath = path.join(siteRoot, ...segments);
  if (filePath !== siteRoot && !filePath.startsWith(siteRoot + path.sep)) return null;
  try {
    const info = await stat(filePath);
    if (info.isFile()) return { filePath, size: info.size };
  } catch {
    // not a file: fall through to index.html
  }
  return null;
}

const server = createServer(async (req, res) => {
  try {
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { Allow: "GET, HEAD", "Content-Type": "text/plain; charset=utf-8" });
      res.end("Method Not Allowed");
      return;
    }

    const urlPath = new URL(req.url ?? "/", "http://localhost").pathname;
    let file = await findFile(urlPath);
    let isAsset = urlPath.startsWith("/assets/");

    if (!file) {
      // A missing file inside /assets is a real 404; any other address is a page route.
      if (isAsset) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not Found");
        return;
      }
      const info = await stat(indexFile);
      file = { filePath: indexFile, size: info.size };
      isAsset = false;
    }

    const ext = path.extname(file.filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": contentTypes[ext] ?? "application/octet-stream",
      "Content-Length": file.size,
      // Files in /assets have a unique name per build; everything else is re-checked each visit.
      "Cache-Control": isAsset ? "public, max-age=31536000, immutable" : "no-cache",
      "X-Content-Type-Options": "nosniff",
    });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    createReadStream(file.filePath)
      .on("error", () => res.destroy())
      .pipe(res);
  } catch (error) {
    console.error(error);
    if (!res.headersSent) res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("The site has not been built yet. Run `npm run build` first.");
  }
});

server.listen(port, host, () => {
  console.log(`Legold Assets site: serving ${siteRoot} on port ${port}`);
});
