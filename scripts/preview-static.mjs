#!/usr/bin/env node
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";

const ROOT = resolve(process.cwd(), "build/client");
const FALLBACK = join(ROOT, "__spa-fallback.html");
const port = Number(
  process.argv.find((arg) => arg.startsWith("--port="))?.slice(7) ?? process.env.PORT ?? 4180,
);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".map": "application/json",
  ".wasm": "application/wasm",
};

if (!existsSync(FALLBACK)) {
  console.error(`[preview:static] ${FALLBACK.replace(process.cwd() + sep, "")} 不存在——先跑 react-router build 再预览`);
  process.exit(1);
}

const fileOf = (pathname) => {
  const clean = normalize(pathname).replaceAll("\\", "/");
  const filePath = resolve(join(ROOT, clean));
  if (filePath !== ROOT && !filePath.startsWith(ROOT + sep)) return null;
  if (existsSync(filePath) && statSync(filePath).isFile()) return filePath;
  if (filePath.startsWith(ROOT + sep) && existsSync(join(filePath, "index.html")))
    return join(filePath, "index.html");
  return null;
};

const serve = (res, filePath, head) => {
  const type = MIME[extname(filePath).toLowerCase()] ?? "application/octet-stream";
  res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-store" });
  if (head) return res.end();
  createReadStream(filePath).pipe(res);
};

createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  const filePath = fileOf(pathname);
  const fallback = !filePath && !extname(pathname);
  const target = filePath ?? (fallback ? FALLBACK : null);
  if (!target) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(`404: ${pathname}`);
    return;
  }
  if (req.method === "HEAD") return serve(res, target, true);
  if (req.method !== "GET") {
    res.writeHead(405).end();
    return;
  }
  serve(res, target, false);
}).listen(port, () => {
  console.log(`[preview:static] build/client @ http://localhost:${port} — 路由回退 __spa-fallback.html，缺失资源 404`);
});
