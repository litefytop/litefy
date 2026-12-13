# 站点组件桶（app/components/index.ts）

做什么：app/components 域的桶入口——`export *` 整桶再导出六份站点组件模块，零运行时代码。

## 组合

- [component-preview](./component-preview.md) — 整桶再导出（export *）
- [mdx](./mdx.md) — 整桶再导出（export *）
- [package-manager-card](./package-manager-card.md) — 整桶再导出（export *）
- [package-manager-tabs](./package-manager-tabs.md) — 整桶再导出（export *）
- [source](./source.md) — 整桶再导出（export *）
- [browser-support-notice](./browser-support-notice.md) — 整桶再导出（export *）

## 步骤

1. 入口只做 `export *` 再导出，逐个指向同域深路径；顶层零可观察副作用——新增站点组件在此登记一行。