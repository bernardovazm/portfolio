// Serves the static export in out/ with the redirects and headers from vercel.json, so the
// production CSP and locale redirect can be exercised locally: `npm run build && npm run preview`.
import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";

const root = join(import.meta.dirname, "..", "out");
const port = Number(process.env.PORT) || 3000;
const vercel = JSON.parse(await readFile(join(import.meta.dirname, "..", "vercel.json"), "utf8"));
const headers = Object.fromEntries(vercel.headers.flatMap((rule) => rule.headers.map((h) => [h.key, h.value])));

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
};

function redirectFor(pathname, acceptLanguage = "") {
  for (const rule of vercel.redirects) {
    if (rule.source !== pathname) continue;
    const condition = rule.has?.find((h) => h.type === "header");
    if (condition && !new RegExp(condition.value).test(acceptLanguage)) continue;
    return rule.destination;
  }
  return null;
}

async function resolveFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const safe = normalize(decoded).replace(/^(\.\.(\/|\\|$))+/, "");
  for (const candidate of [safe, `${safe}.html`, join(safe, "index.html")]) {
    const file = join(root, candidate);
    if (!file.startsWith(root + sep) && file !== root) continue;
    try {
      if ((await stat(file)).isFile()) return file;
    } catch {}
  }
  return null;
}

createServer(async (req, res) => {
  const { pathname, search } = new URL(req.url, "http://localhost");
  const location = redirectFor(pathname, req.headers["accept-language"]);
  if (location) {
    // Vercel passes the query string through on redirects.
    res.writeHead(307, { Location: location + search, ...headers }).end();
    return;
  }
  const file = await resolveFile(pathname);
  const target = file ?? join(root, "404.html");
  res.writeHead(file ? 200 : 404, { "Content-Type": TYPES[extname(target)] ?? "application/octet-stream", ...headers });
  if (req.method === "HEAD") res.end();
  else createReadStream(target).pipe(res);
}).listen(port, () => console.log(`Serving out/ on http://localhost:${port}`));
