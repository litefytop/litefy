#!/usr/bin/env node

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..", "app", "ui");
const BARRELS = new Set(["@/ui", "@/ui/utils", "@/ui/components"]);
const SCAN_EXT = new Set([".ts", ".tsx"]);
const PURE = "@__PURE__";

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (SCAN_EXT.has(name.slice(name.lastIndexOf(".")))) out.push(full);
  }
  return out;
}

const errors = [];

function hasPureBefore(sf, node) {
  const text = sf.getFullText();
  const before = text.slice(Math.max(0, node.getStart(sf) - 40), node.getStart(sf));
  return before.includes(PURE) || text.slice(node.getStart(sf), node.getStart(sf) + 20).includes(PURE);
}

function isCallLike(node) {
  return ts.isCallExpression(node) || ts.isNewExpression(node);
}

function checkFile(file) {
  const src = readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.ESNext, true, file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const rel = relative(join(ROOT, ".."), file).split("\\").join("/");

  for (const stmt of sf.statements) {
    if (ts.isImportDeclaration(stmt) && stmt.importClause) {
      const spec = stmt.moduleSpecifier.text;
      if (BARRELS.has(spec) && !stmt.importClause.isTypeOnly) {
        errors.push(`${rel}:${lineOf(sf, stmt)} 运行时从桶导入（${spec}），改深路径`);
      }
    }
    if (ts.isExportDeclaration(stmt) && stmt.moduleSpecifier) {
      const spec = stmt.moduleSpecifier.text;
      if (BARRELS.has(spec) && !stmt.isTypeOnly) {
        errors.push(`${rel}:${lineOf(sf, stmt)} 运行时从桶再导出（${spec}），改深路径`);
      }
    }

    if (ts.isVariableStatement(stmt)) {
      for (const decl of stmt.declarationList.declarations) {
        const init = decl.initializer;
        if (!init) continue;
        if (isCallLike(init) && !hasPureBefore(sf, init)) {
          errors.push(`${rel}:${lineOf(sf, decl)} 顶层调用未加 /* @__PURE__ */（${init.getText(sf).slice(0, 40)}）`);
        }
        const literal = ts.isObjectLiteralExpression(init)
          ? init
          : isCallLike(init)
            ? init.arguments.find((arg) => ts.isObjectLiteralExpression(arg))
            : undefined;
        if (literal) {
          for (const prop of literal.properties) {
            if (ts.isPropertyAssignment(prop) && ts.isPropertyAccessExpression(prop.initializer)) {
              const head = prop.initializer.expression.getText(sf);
              if (/^[A-Z]/u.test(head) && !head.includes(".")) {
                errors.push(
                  `${rel}:${lineOf(sf, prop)} 顶层读导入值属性（${prop.initializer.getText(sf)}）会拖住整个模块，改写成函数体内读取`,
                );
              }
            }
          }
        }
      }
    }
    if (ts.isExpressionStatement(stmt) && isCallLike(stmt.expression) && !hasPureBefore(sf, stmt.expression)) {
      errors.push(`${rel}:${lineOf(sf, stmt)} 顶层调用语句未加 /* @__PURE__ */`);
    }
  }
}

function lineOf(sf, node) {
  return sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
}

for (const file of walk(ROOT)) checkFile(file);

if (errors.length) {
  console.error(`UI 桶副作用门禁：${errors.length} 处不合规`);
  for (const e of errors.slice(0, 40)) console.error("  " + e);
  process.exit(1);
}
console.log("✓ UI 桶副作用门禁：顶层零副作用、无运行时桶导入");
