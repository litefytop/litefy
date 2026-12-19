# 模板框（app/components/templates-detail.tsx）

做什么：单模板的全宽详情视图——「像一个占据全页面的 tab」，不是文档正文里的 demo 框。

## 组合

- [demo-fit-box](./demo-fit-box.md) — 使用其 `DemoFitBox`
- [docs-codeblock](./docs-codeblock.md) — 使用其 `LazyCodeStage`

## 步骤

- 展示页签直接渲染模板 demo；源码页签首次点开才懒加载 `entry.loadCode` 的预高亮分片，经 `LazyCodeStage` 先占 4:3 空窗、分片到位直接出成品，不显示提示文案、不闪纯文本。