# ComponentPreview 舞台（app/components/component-preview.tsx）

做什么：组件 demo 的展示舞台（`展示` / `查看源码` 页签的 preview 面板内容），demo 以普通组件直接渲染在文档流里（不做 iframe 隔离——浮层属页面层，响应式验证由开发者缩放浏览器窗口完成）。

## 组合

- [docs-codeblock](./docs-codeblock.md) — 使用其 `CodeStage`
- [i18n](../lib/i18n.md) — 使用其 `siteDefaultLanguage`

## 步骤
