import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

/* 站点自用字形面：35 个字形文件，没有 index.tsx —— 任何"全量面"模块都不存在。 */
const FACE_DIR = "app/ui/icons";
/* 每库一份分发目录：35 个 icon-<kebab>.tsx 加一个仅供站点演示的 index.tsx（不分发）。 */
const GLYPHS_ROOT = "packages/cli/adapters/glyphs";

const map = JSON.parse(readFileSync("scripts/icon-map.json", "utf8")).glyphs;
const expectedFiles = map.map((glyph) => `${glyph.file}.tsx`).toSorted();
const exportOf = new Map(map.map((glyph) => [glyph.file, glyph.export]));

function fail(message) {
  console.error(`✗ icon adapter gate: ${message}`);
  process.exit(1);
}

// Extract the key sequence of an object literal `export const <name>... = { ... }` (ends at the first line-start `}`)
function extractMapKeys(source, file, name) {
  const match = source.match(new RegExp(`export const ${name}[^=]*= \\{([\\s\\S]*?)\\n\\}`, "u"));
  if (!match) fail(`${file}: export const ${name} not found`);
  const keys = [...match[1].matchAll(/^[ \t]*([A-Za-z0-9_]+)[ \t]*:/gmu)].map((m) => m[1]);
  if (keys.length === 0) fail(`${file}: export const ${name} has no keys`);
  return keys;
}

/* 1. 字形文件清单：站点面与三库都必须正好是 map 里的 35 个文件，多一个少一个都红。 */
function glyphFilesIn(dir) {
  return readdirSync(dir)
    .filter((name) => name.startsWith("icon-") && name.endsWith(".tsx"))
    .filter((name) => name !== "icon-base.tsx")
    .toSorted();
}

const faceFiles = glyphFilesIn(FACE_DIR);
if (faceFiles.join(",") !== expectedFiles.join(",")) {
  fail(`${FACE_DIR}: glyph files diverge from scripts/icon-map.json`);
}
if (statSync(join(FACE_DIR, "index.tsx"), { throwIfNoEntry: false })) {
  fail(`${FACE_DIR}: index.tsx must not exist — a module re-exporting all 35 defeats per-glyph import`);
}

const libDirs = readdirSync(GLYPHS_ROOT)
  .filter((name) => statSync(join(GLYPHS_ROOT, name)).isDirectory())
  .map((lib) => join(GLYPHS_ROOT, lib));

for (const dir of libDirs) {
  const files = glyphFilesIn(dir);
  if (files.join(",") !== expectedFiles.join(",")) {
    fail(`${dir}: glyph files diverge from scripts/icon-map.json`);
  }
}

/* 2. 每份字形文件必须导出契约名（<Name>Icon），站点面与三库逐一对齐。 */
const allGlyphFiles = [FACE_DIR, ...libDirs].flatMap((dir) =>
  glyphFilesIn(dir).map((name) => join(dir, name)),
);
for (const path of allGlyphFiles) {
  const base = path.split(/[\\/]/u).at(-1).replace(/\.tsx$/u, "");
  const expected = exportOf.get(base);
  const source = readFileSync(path, "utf8");
  if (!new RegExp(`export (?:function|const) ${expected}\\b`, "u").test(source)) {
    fail(`${path}: expected an export named ${expected}`);
  }
}

/* 3. 三库的名字表（桶，仅站点演示用）键序必须与 map 一致。 */
const buckets = libDirs
  .map((dir) => join(dir, "index.tsx"))
  .filter((path) => statSync(path, { throwIfNoEntry: false })?.isFile());
if (buckets.length !== libDirs.length) fail(`${GLYPHS_ROOT}: every library needs its demo bucket`);

const contractOrder = map.map((glyph) => glyph.name);
for (const path of buckets) {
  const source = readFileSync(path, "utf8");
  const icons = extractMapKeys(source, path, "icons");
  const names = extractMapKeys(source, path, "sourceNames");
  if (icons.join(",") !== names.join(",")) fail(`${path}: icons and sourceNames key order diverge`);
  if (icons.join(",") !== contractOrder.join(",")) {
    const missing = contractOrder.filter((key) => !icons.includes(key));
    const extra = icons.filter((key) => !contractOrder.includes(key));
    fail(`${path}: key set diverges from icon-map — missing [${missing}] extra [${extra}]`);
  }
}

/* 4. 摇树门禁：字形与桶文件必须零顶层副作用。`X.displayName = "X"` 这类顶层赋值会让整份
   模块不可摇（实测单字形 1.5KB → 16.7KB）。字形用带 @__PURE__ 标注的调用或薄包装规避，
   生成面靠本规则兜住。 */
const TOP_LEVEL_ASSIGN = /^[A-Za-z_$][\w$]*\.[\w$]+\s*=/u;
const TOP_LEVEL_CALL = /^[A-Za-z_$][\w$]*\s*\(/u;
for (const path of [...allGlyphFiles, ...buckets]) {
  const lines = readFileSync(path, "utf8").split(/\r?\n/u);
  lines.forEach((line, index) => {
    if (/^\s/u.test(line)) return;
    if (TOP_LEVEL_ASSIGN.test(line) || TOP_LEVEL_CALL.test(line)) {
      fail(`${path}:${index + 1} 顶层副作用（${line.trim().slice(0, 40)}）会让字形不可摇`);
    }
  });
}

/* 5. 生成物漂移检查：每个库 35 个成品字形文件 + 演示桶都由 scripts/icon-map.json 生成，
   手改或忘了重跑生成器都在这里红。 */
try {
  const out = execFileSync(process.execPath, ["scripts/gen-icon-glyphs.mjs", "--check"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  process.stdout.write(out);
} catch (error) {
  const detail = error?.stderr || error?.stdout || error?.message || String(error);
  fail(`generated glyph files drifted:\n${detail}`);
}

console.log(
  `✓ icon adapter gate: ${map.length} glyphs × ${libDirs.length} libs + site face, no bucket`,
);