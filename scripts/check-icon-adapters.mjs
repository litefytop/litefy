import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

const FACE_DIR = "app/ui/icons";
const GLYPHS_ROOT = "packages/cli/adapters/glyphs";

const map = JSON.parse(readFileSync("scripts/icon-map.json", "utf8")).glyphs;
const expectedFiles = map.map((glyph) => `${glyph.file}.tsx`).toSorted();
const exportOf = new Map(map.map((glyph) => [glyph.file, glyph.export]));

function fail(message) {
  console.error(`✗ icon adapter gate: ${message}`);
  process.exit(1);
}

function extractMapKeys(source, file, name) {
  const match = source.match(new RegExp(`export const ${name}[^=]*= \\{([\\s\\S]*?)\\n\\}`, "u"));
  if (!match) fail(`${file}: export const ${name} not found`);
  const keys = [...match[1].matchAll(/^[ \t]*([A-Za-z0-9_]+)[ \t]*:/gmu)].map((m) => m[1]);
  if (keys.length === 0) fail(`${file}: export const ${name} has no keys`);
  return keys;
}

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