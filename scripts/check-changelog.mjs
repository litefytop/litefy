#!/usr/bin/env node
// 发版覆盖检查：上个 CHANGELOG 提交之后是否还有未入日志的分发面变更。
// 规则见 .agents/blueprints/distribution/cli.md（「发版覆盖检查」条）。
import { execSync } from "node:child_process";

const CHANGELOG = "packages/cli/CHANGELOG.md";
const SURFACES = [
  "app/ui/",
  "packages/cli/skill/",
  "packages/cli/adapters/",
  "packages/cli/registry.json",
  "scripts/copy-registry.js",
];

const git = (cmd) => execSync(cmd, { encoding: "utf8" }).trim();

const last = git(`git log -1 --format=%H -- ${CHANGELOG}`);
if (!last) {
  console.error("check-changelog: CHANGELOG 没有提交历史，无法确定检查范围");
  process.exit(1);
}

const commits = git(`git log --format="%H %s" ${last}..HEAD`)
  .split("\n")
  .filter(Boolean);

const missed = commits.filter((line) => {
  const hash = line.slice(0, 40);
  const files = git(`git show --name-only --format= ${hash}`).split("\n").filter(Boolean);
  return files.some((f) => SURFACES.some((s) => f === s || f.startsWith(s)));
});

if (missed.length === 0) {
  console.log("check-changelog: CHANGELOG 已覆盖全部分发面变更，无漏写");
  process.exit(0);
}

console.log(`check-changelog: 存在未入日志的分发面变更（${missed.length} 个提交）：`);
for (const line of missed) console.log(`  ${line.slice(41)} (${line.slice(0, 7)})`);
console.log("写新小节前按 .agents/skills/changelog 技能补齐 packages/cli/CHANGELOG.md。");
process.exit(1);
