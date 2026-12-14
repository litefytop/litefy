import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { describe, expect, it, vi } from "vitest";

const captures = vi.hoisted(() => [] as Array<{ text: string; source: string }>);

vi.mock("../app/ui/utils/cn", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../app/ui/utils/cn")>();
  return {
    ...actual,
    cn(...inputs: Parameters<typeof actual.cn>) {
      const text = actual.cn(...inputs);
      const stack = new Error().stack ?? "";
      let source = "unknown";
      for (const line of stack.split("\n")) {
        const normalized = line.replaceAll("\\", "/");
        const at = normalized.indexOf("app/ui/");
        if (at === -1) continue;
        const match = normalized.slice(at).match(/^(app\/ui\/.*?):(\d+):(\d+)/u);
        if (!match || match[1] === "app/ui/utils/cn.ts") continue;
        source = `${match[1]}:${match[2]}`;
        break;
      }
      captures.push({ text, source });
      return text;
    },
  };
});

function staticText(node: ts.Node): string | undefined {
  if (ts.isStringLiteralLike(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isParenthesizedExpression(node)) return staticText(node.expression);
  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken) {
    const left = staticText(node.left);
    const right = staticText(node.right);
    return left === undefined || right === undefined ? undefined : left + right;
  }
  return undefined;
}

function collectStaticJsxClasses() {
  const root = path.resolve("app/ui");
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.tsx?$/u.test(entry.name)) files.push(full);
    }
  };
  walk(root);
  const found: Array<{ text: string; source: string }> = [];
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const relative = path.relative(process.cwd(), file).replaceAll("\\", "/");
    const visit = (node: ts.Node) => {
      if (ts.isJsxAttribute(node) && ts.isIdentifier(node.name) && node.name.text === "className" && node.initializer) {
        const initializer = node.initializer;
        const expression = ts.isJsxExpression(initializer) ? initializer.expression : initializer;
        if (expression) {
          const merged = staticText(expression);
          if (merged && merged.length > 300) {
            const pos = source.getLineAndCharacterOfPosition(node.getStart(source));
            found.push({ text: merged, source: `${relative}:${pos.line + 1}` });
          }
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
  }
  return found;
}

describe("class-length merged output", () => {
  it("reports every resolvable merged class string over 300 characters", { timeout: 15_000 }, async () => {
    const skins = path.resolve("app/ui/skins");
    const files = fs.readdirSync(skins).filter((name) => name.endsWith(".tsx")).toSorted();
    const propSets = [
      {},
      { size: "sm" },
      { size: "md" },
      { size: "lg" },
      { size: "xl" },
      { variant: "primary" },
      { variant: "outline" },
      { variant: "text" },
      { disabled: true },
      { orientation: "vertical" },
      { state: "upcoming" },
      { items: [], data: [], columns: [], options: [], value: [], defaultValue: [] },
    ];
    for (const file of files) {
      try {
        const module = await import(pathToFileURL(path.join(skins, file)).href);
        for (const [name, exported] of Object.entries(module)) {
          if (typeof exported !== "function") continue;
          if (/^[A-Z]/u.test(name)) {
            for (const props of propSets) {
              try {
                renderToStaticMarkup(React.createElement(exported as React.ComponentType<object>, props));
              } catch {
                // Missing required props are not unresolved class strings.
              }
            }
          } else if (!name.startsWith("use")) {
            for (const props of propSets) {
              try {
                (exported as (...args: object[]) => unknown)(props);
              } catch {
                // Variant factories with incompatible signatures are skipped.
              }
            }
          }
        }
      } catch {
        // Import failures are not unresolved class strings.
      }
    }

    const cnWarnings = captures
      .filter((entry) => entry.text.length > 300)
      .toSorted((a, b) => b.text.length - a.text.length);
    const jsxWarnings = collectStaticJsxClasses().toSorted((a, b) => b.text.length - a.text.length);
    const unique = (entries: Array<{ text: string; source: string }>) => {
      const seen = new Set<string>();
      return entries.filter((entry) => {
        const key = `${entry.source}\n${entry.text}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    };
    const cn = unique(cnWarnings);
    const jsx = unique(jsxWarnings);
    const lines = [
      "# Vitest class-length merged report",
      "# Threshold: >300",
      "# Report-only: 长串不代表冗余，配对/状态类必须成套保留；是否拆分由人工审核，不在测试里删类",
      `CN_MERGED: ${cn.length}`,
      `JSX_STATIC: ${jsx.length}`,
      "",
    ];
    for (const [kind, entries] of [["CN_MERGED", cn], ["JSX_STATIC", jsx]] as const) {
      for (const entry of entries) {
        lines.push(`### ${kind} ${entry.text.length}  ${entry.source}`, entry.text, "");
      }
    }
    const output = path.resolve("temp/class-length-merged-vitest.txt");
    fs.writeFileSync(output, lines.join("\n"), "utf8");
    // 报告制 + 存量白名单（用户定 2026-12-11）：超 300 只登记供审核，不自动删类——
    // 长串多是状态配对与语义类的叠加，删类会直接丢样式。存量登记在 baseline，
    // 只有「新出现的来源」才判失败；存量长度变化不报警，避免每次编辑都炸。
    const baselinePath = path.resolve("tests/class-length.baseline.json");
    const current = [...cn, ...jsx].map((entry) => ({ source: entry.source, length: entry.text.length }));
    const longest = current.map((entry) => entry.length);
    process.stdout.write(
      `[class-length] >300：${current.length} 处（CN ${cn.length} / JSX ${jsx.length}）` +
        `${longest.length ? `，最长 ${Math.max(...longest)} 字符` : ""} → ${path.relative(process.cwd(), output)}\n`,
    );
    if (process.env.UPDATE_BASELINE === "1" || !fs.existsSync(baselinePath)) {
      fs.writeFileSync(baselinePath, `${JSON.stringify(current, null, 2)}\n`, "utf8");
      process.stdout.write(
        `[class-length] 已登记存量 ${current.length} 条 → tests/class-length.baseline.json\n`,
      );
      return;
    }
    const known = new Set(
      (JSON.parse(fs.readFileSync(baselinePath, "utf8")) as Array<{ source: string }>).map(
        (entry) => entry.source,
      ),
    );
    const fresh = current.filter((entry) => !known.has(entry.source));
    if (fresh.length) {
      console.error(`[class-length] 新增超长串 ${fresh.length} 处（需审核，可用 UPDATE_BASELINE=1 重登记）：`);
      for (const entry of fresh) console.error(`  ${entry.length} 字符  ${entry.source}`);
    }
    expect(fresh).toEqual([]);
  });
});
