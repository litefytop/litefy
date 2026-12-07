#!/usr/bin/env node
// UI 桶副作用门禁：扫描 app/ui/**/*.{ts,tsx}
// 规则 1：库内与站点对 `@/ui`、`@/ui/utils` 的运行时导入/再导出 → 报错（类型导入放行）
// 规则 2：模块顶层可调用表达式（const/let 初始化、裸调用语句）未前置 `/* @__PURE__ */` → 报错
// 规则 3：被摇树拉进来的绑定若顶层读了导入值的属性（`X.prop` 作为顶层对象字面量属性值），
//         整块不可摇 → 报错，要求改成函数体内部读取
// 规则 1 与 3 静态可判；规则 2 覆盖 new / Object.assign / 工厂调用 / React.memo 等写法。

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
    // 规则 1：运行时桶导入 / 再导出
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

    // 规则 2：顶层可调用表达式未加纯标注
    if (ts.isVariableStatement(stmt)) {
      for (const decl of stmt.declarationList.declarations) {
        const init = decl.initializer;
        if (!init) continue;
        if (isCallLike(init) && !hasPureBefore(sf, init)) {
          errors.push(`${rel}:${lineOf(sf, decl)} 顶层调用未加 /* @__PURE__ */（${init.getText(sf).slice(0, 40)}）`);
        }
        // 规则 3：顶层对象字面量（含 Object.assign 的实参对象）属性值读导入绑定属性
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
