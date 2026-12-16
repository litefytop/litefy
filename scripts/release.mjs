import path from "node:path";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";


const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");

const [version, ...flags] = process.argv.slice(2);

if (!version || !/^\d+\.\d+\.\d+$/u.test(version)) {
  console.error("Usage: node scripts/release.mjs <x.y.z> [--changelog]");
  process.exit(1);
}

const pkgPath = path.join(repoRoot, "packages", "cli", "package.json");
const changelogPath = path.join(repoRoot, "changelog", "cli.md");
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));

if (pkg.version === version) {
  console.error(`release: version ${version} is already set in packages/cli/package.json`);
  process.exit(1);
}

pkg.version = version;
fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);
console.log(`release: bumped packages/cli/package.json to ${version}`);

if (flags.includes("--changelog")) {
  const source = fs.readFileSync(changelogPath, "utf8");
  const firstSection = /^## \d+\.\d+\.\d+\s*$/mu.exec(source);
  if (new RegExp(`^## ${version.replaceAll(".", "\\.")}\\s*$`, "mu").test(source)) {
    console.error(`release: changelog/cli.md already has a ${version} section`);
    process.exit(1);
  }
  const head = firstSection ? source.slice(0, firstSection.index) : source;
  const tail = firstSection ? source.slice(firstSection.index) : "";
  fs.writeFileSync(changelogPath, `${head}## ${version}\n\n${tail}`);
  console.log(`release: opened changelog/cli.md section ## ${version} — write the notes before publishing`);
}

execFileSync(process.execPath, [path.join(repoRoot, "scripts", "copy-registry.js")], { stdio: "inherit" });
console.log("release: registry.json regenerated");

console.log(`
Next steps (manual):
  1. Review the diff — registry.json, CHANGELOG notes
  2. pnpm types:check
  3. pnpm cli:publish
  4. Commit and push (GitHub)`);
