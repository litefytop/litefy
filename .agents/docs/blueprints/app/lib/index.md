# 站点工具桶（app/lib/index.ts）

做什么：app/lib 域的桶入口——`export *` 整桶再导出 i18n / markdown-url / shared 三份，零运行时代码。

## 组合

- [i18n](./i18n.md) — 整桶再导出（export *）
- [markdown-url](./markdown-url.md) — 整桶再导出（export *）
- [shared](./shared.md) — 整桶再导出（export *）

## 步骤

1. 入口只做 `export *` 再导出，逐个指向同域深路径；顶层零可观察副作用——新增站点工具先在此登记一行。