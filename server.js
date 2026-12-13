// Tiny static server for the exported site (the "out" folder), for cPanel's Node.js App (Passenger).
// No dependencies. Serves clean URLs (/faq -> faq.html), the redirects in _redirects, and a quiet
// stand-in for the Cloudflare-only analytics paths (/_t/*) so the browser console stays clean.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "out");
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8", ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".ico": "image/x-icon", ".woff": "font/woff", ".woff2": "font/woff2", ".ipynb": "application/json; charset=utf-8",
  ".map": "application/json",
};

// "/from /to 301" lines, as in public/_redirects
const redirects = new Map();
try {
  for (const line of fs.readFileSync(path.join(ROOT, "_redirects"), "utf8").split("\n")) {
    const [from, to, code] = line.trim().split(/\s+/);
    if (from && to && !from.startsWith("#")) redirects.set(from, { to, code: Number(code) || 301 });
  }
} catch {}

const isFile = (p) => { try { return fs.statSync(p).isFile(); } catch { return false; } };

function resolve(urlPath) {
  const clean = path.normalize(decodeURIComponent(urlPath)).replace(/^([/\\])+/, "");
  const base = path.join(ROOT, clean);
  if (base !== ROOT && !base.startsWith(ROOT + path.sep)) return null; // no climbing out of "out"
  for (const candidate of [base, `${base}.html`, path.join(base, "index.html")]) if (isFile(candidate)) return candidate;
  return null;
}

http.createServer((req, res) => {
  try {
    const url = new URL(req.url ?? "/", "http://x");
    if (req.method !== "GET" && req.method !== "HEAD" && !url.pathname.startsWith("/_t/")) { res.writeHead(405).end(); return; }

    if (url.pathname === "/_t/s.js") { res.writeHead(200, { "content-type": "application/javascript" }).end("/* analytics off */"); return; }
    if (url.pathname.startsWith("/_t/")) { res.writeHead(204).end(); return; }

    const redirect = redirects.get(url.pathname);
    if (redirect) { res.writeHead(redirect.code, { location: redirect.to }).end(); return; }

    const file = resolve(url.pathname);
    if (!file) {
      const notFound = path.join(ROOT, "404.html");
      res.writeHead(404, { "content-type": TYPES[".html"] });
      res.end(isFile(notFound) ? fs.readFileSync(notFound) : "Not found");
      return;
    }
    const ext = path.extname(file);
    res.writeHead(200, {
      "content-type": TYPES[ext] ?? "application/octet-stream",
      "cache-control": file.includes(`${path.sep}_next${path.sep}static${path.sep}`) ? "public, max-age=31536000, immutable"
        : ext === ".html" ? "no-cache" : "public, max-age=3600",
      "x-content-type-options": "nosniff",
    });
    if (req.method === "HEAD") res.end(); else fs.createReadStream(file).pipe(res);
  } catch {
    res.writeHead(400).end("Bad request");
  }
}).listen(process.env.PORT || 3000);
