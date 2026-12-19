import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";


const LIMITS = { zh: 100, en: 200 };
const docsDir = join(process.cwd(), "content", "docs");
const whitelist = JSON.parse(readFileSync(join(docsDir, "sync.json"), "utf8")).synced;
const demosDir = join(process.cwd(), "app", "demos");

const failures = [];

function paragraphs(text, lang) {
  const lines = text.split("\n").map((l) => l.replace(/\r$/u, ""));
  const heading = lang === "zh" ? "## 用法" : "## Usage";
  const collected = [];
  let inUsage = false;
  for (const line of lines) {
    if (line.startsWith(heading)) {
      inUsage = true;
      continue;
    }
    if (inUsage && line.startsWith("## ")) break;
    if (inUsage && line.startsWith("### ")) break;
    if (inUsage && line.startsWith("<ComponentPreview")) break;
    if (inUsage && line.trim() && !line.startsWith("<") && !line.startsWith("|")) {
      collected.push(line);
    }
  }
  return collected;
}

function usageProse(text, lang) {
  const lines = text.split("\n").map((l) => l.replace(/\r$/u, ""));
  const heading = lang === "zh" ? "## 用法" : "## Usage";
  const collected = [];
  let inUsage = false;
  let inFence = false;
  for (const line of lines) {
    if (!inUsage) {
      if (line.startsWith(heading)) inUsage = true;
      continue;
    }
    if (line.startsWith("## ")) break;
    const t = line.trim();
    if (t.startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence || !t || t.startsWith("#") || t.startsWith("<") || t.startsWith("|")) continue;
    collected.push(t);
  }
  return collected;
}

function check(file, lang) {
  const text = readFileSync(file, "utf8");
  const paras = paragraphs(text, lang);
  const limit = LIMITS[lang];
  if (paras.length === 0) return;
  const total = [...paras.join("")].length;
  if (paras.length > 1 || total > limit) {
    failures.push(
      `${file}：首个 demo 前 ${paras.length} 段共 ${total} 字（限一段 ≤ ${limit} 字）——demo 已表达的观感与交互不进正文，机制细节归 API 表格`,
    );
  }
  const prose = usageProse(text, lang);
  const proseTotal = [...prose.join("")].length;
  if (proseTotal > limit) {
    failures.push(
      `${file}：用法节正文共 ${proseTotal} 字（限 ≤ ${limit} 字）——行为与用法细节归 packages/cli/skill/references/，文档页只留安装、demo、API、键盘与数据属性`,
    );
  }
}

for (const f of readdirSync(join(docsDir, "component"))) {
  if (f.endsWith(".zh.mdx")) check(join(docsDir, "component", f), "zh");
  else if (f.endsWith(".mdx") && whitelist.includes(`component/${f.replace(/\.mdx$/u, "")}`)) {
    check(join(docsDir, "component", f), "en");
  }
}

for (const dir of readdirSync(demosDir)) {
  for (const f of readdirSync(join(demosDir, dir))) {
    if (!f.endsWith(".tsx")) continue;
    const file = join(demosDir, dir, f);
    const text = readFileSync(file, "utf8");
    const start = text.lastIndexOf("return (");
    const match = /<([A-Za-z][A-Za-z0-9]*)\b/u.exec(text.slice(start));
    if (!match) continue;
    const [, tag] = match;
    if (/^[A-Z]/u.test(tag)) continue;
    const openTag = /^<[^>]*>/u.exec(text.slice(start + match.index))?.[0] ?? "";
    const className = /className="([^"]*)"/u.exec(openTag)?.[1] ?? "";
    if (/h-full/u.test(className) && /w-full/u.test(className)) continue;
    if (/(items-center|justify-center|justify-items-center)/u.test(className)) continue;
    if ((!/w-full/u.test(className) || /max-w-/u.test(className)) && /mx-auto/u.test(className)) continue;
    failures.push(
      `${file}：demo 根容器缺少居中令牌（items-center / justify-center；撑满舞台的 w-full 根 mx-auto 无效）——.agents/skills/write-ui-docs/references/demo-format.md 容器节`,
    );
  }
}

for (const f of readdirSync(join(docsDir, "utils"))) {
  if (!f.endsWith(".mdx")) continue;
  const file = join(docsDir, "utils", f);
  const text = readFileSync(file, "utf8");
  if (/^\s*<ComponentPreview/mu.test(text)) {
    failures.push(`${file}：utils 文档禁止 <ComponentPreview>——工具函数不配 live demo，配对用法演示归组件文档`);
  }
  const slug = f.replace(/\.mdx$/u, "").replace(/\.zh$/u, "");
  const isZh = f.endsWith(".zh.mdx");
  const heading = isZh ? "## 安装" : "## Installation";
  const usageHeading = isZh ? "## 用法" : "## Usage";
  const apiHeading = isZh ? "## API 参考" : "## API Reference";
  const lines = text.split("\n");
  const idx = lines.findIndex((l) => l.trim() === heading);
  const first = idx === -1 ? null : lines.slice(idx + 1).find((l) => l.trim())?.trim();
  const expected = `<Installation name="${slug}" />`;
  if (first !== expected) {
    failures.push(`${file}：安装节首行必须是 ${expected}（实际为 ${first ?? "缺失"}）`);
  }
  const usageStart = lines.findIndex((l) => l.trim() === usageHeading);
  if (usageStart === -1) {
    failures.push(`${file}：缺少用法节（${usageHeading}）`);
  } else {
    const usageEnd = lines.findIndex((l, i) => i > usageStart && l.trim() === apiHeading);
    const usageLines = lines.slice(usageStart + 1, usageEnd === -1 ? lines.length : usageEnd);
    const fenceCount = usageLines.filter((l) => l.trim().startsWith("```")).length;
    if (fenceCount !== 2) {
      let ok = true;
      let lastHeadingAt = -1;
      let sawTextAfterHeading = false;
      let openPending = false;
      for (const [i, l] of usageLines.entries()) {
        const t = l.trim();
        if (/^###\s/u.test(t)) {
          lastHeadingAt = i;
          sawTextAfterHeading = false;
          openPending = false;
        } else if (t.startsWith("```")) {
          if (!openPending) {
            openPending = true;
            if (lastHeadingAt === -1 || !sawTextAfterHeading) {
              ok = false;
              break;
            }
          } else {
            openPending = false;
          }
        } else if (t && lastHeadingAt !== -1) {
          sawTextAfterHeading = true;
        }
      }
      if (!ok) {
        failures.push(
          `${file}：用法节必须恰好包含 1 个代码块，或采用多用法格式（每个代码块各自处于一个 ### 小节且小节内有一行说明文字）`,
        );
      }
    }
  }
  let state = "outside";
  let closeAt = -1;
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].trim().startsWith("```")) continue;
    if (state === "outside") {
      if (closeAt !== -1 && !lines.slice(closeAt + 1, i).some((l) => l.trim())) {
        failures.push(`${file}：第 ${closeAt + 1} 行与第 ${i + 1} 行的两个代码块之间没有文字——应合并为一个代码块`);
      }
      state = "inside";
    } else {
      state = "outside";
      closeAt = i;
    }
  }
}

function walkDocs(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkDocs(p));
    else if (entry.name.endsWith(".mdx")) out.push(p);
  }
  return out;
}

for (const file of walkDocs(docsDir)) {
  const lines = readFileSync(file, "utf8").split("\n");
  let inFence = false;
  for (const [i, raw] of lines.entries()) {
    const line = raw.replace(/\r$/u, "");
    if (/^\s*(```|~~~)/u.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    if (/^#{1,6}\s/u.test(line) && /[（）()【】[\]]/u.test(line)) {
      failures.push(
        `${file}：第 ${i + 1} 行标题含括号（${line.trim()}）——标题只写名称，补充说明归正文或表格`,
      );
    }
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  console.error(`\n✗ 文档格式门禁：${failures.length} 处违规`);
  process.exit(1);
}
console.log("✓ 文档格式门禁：用法节一行概括、demo 居中、utils 统一模板与标题无括号全部合规");
