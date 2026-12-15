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

/* 方案样式在分发面自洽：仓库里方案 index.css 是薄主题层，跨方案语法（共享
   语法层）住 app/ui/schemes/base.css，站点构建与主题编辑器导出各自引入/合成。
   镜像 /r/ 时把 base 拼在方案层之前写入同一路径，消费方拿到的 index.css 一份
   即完整样式表——import 一次就生效，不存在「还要记得带 base.css」的第二步。 */
const SCHEME_INDEX_RE = /^app\/ui\/schemes\/([^/]+)\/index\.css$/u;
const substratePath = path.join(repoRoot, "app", "ui", "schemes", "base.css");

function schemeIndexSource(repoPath) {
  const from = path.join(repoRoot, repoPath);
  if (!fs.existsSync(from)) return null;
  if (!fs.existsSync(substratePath)) {
    missing.push("app/ui/schemes/base.css");
    return null;
  }
  return `${fs.readFileSync(substratePath, "utf8").trimEnd()}\n\n${fs.readFileSync(from, "utf8")}`;
}

for (const entry of Object.values(registry)) {
  const urls = entry.files?.length ? entry.files : [entry.url];
  if (entry.skin) urls.push(entry.skin);
  for (const url of urls) {
    const at = url.indexOf(MARKER);
    if (at === -1) continue;
    const repoPath = url.slice(at + MARKER.length);
    const to = path.join(siteRoot, repoPath);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    if (SCHEME_INDEX_RE.test(repoPath)) {
      const composed = schemeIndexSource(repoPath);
      if (composed === null) continue;
      fs.writeFileSync(to, composed, "utf8");
    } else {
      const from = path.join(repoRoot, repoPath);
      if (!fs.existsSync(from)) {
        missing.push(repoPath);
        continue;
      }
      fs.copyFileSync(from, to);
    }
    copied += 1;
  }
}

fs.copyFileSync(registryPath, path.join(siteRoot, "registry.json"));

/* Skeletons import their glyphs as `../icons/icon-*` — a sibling dir of
   components/ in the consumer's tree. The mirror keeps repo paths, so the site
   face (app/ui/icons, byte-identical to the lucide distribution) is copied to
   app/ui/icons inside public/r as well; without it tsc cannot resolve those
   imports against the mirror. */
const faceFrom = path.join(repoRoot, "app", "ui", "icons");
const faceTo = path.join(siteRoot, "app", "ui", "icons");
let faced = 0;
if (fs.existsSync(faceFrom)) {
  fs.mkdirSync(faceTo, { recursive: true });
  for (const name of fs.readdirSync(faceFrom)) {
    if (!name.endsWith(".tsx")) continue;
    fs.copyFileSync(path.join(faceFrom, name), path.join(faceTo, name));
    faced += 1;
  }
}

console.log(
  `sync-sources: copied ${copied} file(s) + registry.json + ${faced} icon face file(s) into public/r`,
);
if (missing.length) {
  console.error(`sync-sources: missing in repo:\n  ${missing.join("\n  ")}`);
  process.exit(1);
}
