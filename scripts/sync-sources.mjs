import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

/* Mirror the registry and every entry URL into public/r/ — the distribution
   site's single channel (distribution/cli.md). Registry URLs point at
   https://litefy.top/r/<repoPath>; the copy reads the working tree directly and
   writes the same repoPath layout so served paths match the URLs verbatim.
   The site build runs this script; the mirror is a build artifact and is
   gitignored — deploys purge stale caches automatically, `--clean` removes the
   local copy. */

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const registryPath = path.join(repoRoot, "packages", "cli", "registry.json");
const siteRoot = path.join(repoRoot, "public", "r");

if (process.argv.includes("--clean")) {
  fs.rmSync(siteRoot, { recursive: true, force: true });
  console.log("sync-sources: removed public/r");
  process.exit(0);
}

const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));

const MARKER = "/r/";
let copied = 0;
let missing = [];

for (const entry of Object.values(registry)) {
  const urls = entry.files?.length ? entry.files : [entry.url];
  if (entry.skin) urls.push(entry.skin);
  for (const url of urls) {
    const at = url.indexOf(MARKER);
    if (at === -1) continue;
    const repoPath = url.slice(at + MARKER.length);
    const from = path.join(repoRoot, repoPath);
    const to = path.join(siteRoot, repoPath);
    if (!fs.existsSync(from)) {
      missing.push(repoPath);
      continue;
    }
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
    copied += 1;
  }
}

fs.copyFileSync(registryPath, path.join(siteRoot, "registry.json"));

console.log(`sync-sources: copied ${copied} file(s) + registry.json into public/r`);
if (missing.length) {
  console.error(`sync-sources: missing in repo:\n  ${missing.join("\n  ")}`);
  process.exit(1);
}
