# ComponentPreview 舞台（app/components/component-preview.tsx）

做什么：组件 demo 的展示舞台（`展示` / `查看源码` 页签的 preview 面板内容），demo 直接渲染在文档流里（不做 iframe 隔离——浮层属页面层，响应式验证靠缩放窗口）。舞台两档，由 `stage` 选：`inline`（默认，4:3 定窗）与 `page`（整页级组合用，内容定高、占满正文栏）；`inline` 展示与源码页签、安装卡同尺寸；`page` 去掉 `inline` 定窗，高度随内容。

## 组合

- [docs-codeblock](./docs-codeblock.md) — 使用其 `LazyCodeStage`
- [i18n](../lib/i18n.md) — 使用其 `siteDefaultLanguage`

## 步骤

- 根容器 `component-preview-container my-4 not-typography w-full @container`，可带 `description` 段落；`figure` 描边圆角 `overflow-hidden rounded-xl border`。
- 舞台（preview 面板）类串收在 `STAGE_CLASSES`，按 `stage` 取档：
  - `inline`：`flex aspect-[4/3] w-full overflow-auto bg-background p-2 *:m-auto *:min-w-0`——所有断点统一 4:3 定窗、占满正文栏宽，与源码页同尺寸，切页签容器不跳高；内容居中、超高或超宽时舞台内滚动。
  - `page`：`flex w-full overflow-auto bg-background p-4 *:min-w-0 sm:p-6`——占满正文栏（`docs-article` 的 `max-w-4xl`）、高度随内容、内容顶对齐；给查询工具栏 + 表格 + 分页这类整页级组合 demo 用，文档以 `<ComponentPreview name="…" stage="page" />` 选档。
- 源码页（code 面板）：首次点开才挂载并懒加载 demo 源码的 `?highlight` 预高亮分片（`LazyCodeStage`），加载前先占同尺寸的 4:3 空窗、分片到位直接出高亮成品——不显示「加载中…」文案、不闪纯文本、不塌高；源码页不随 `stage="page"` 变。
- 页签：`Tabs` 取 `flex-col-reverse`（页签条在舞台下方），`panelClassName="min-h-0 overflow-hidden"`、`scroller` 居中、`unmountOnHide={false}`；`hideCode` 时只渲染舞台不挂 Tabs。
- 懒加载：`getLazyDemo` 缓存 `lazy()` 组件；`demo.loadCode` 取 `?highlight` 分片，Promise 缓存归 highlight-code；`demos[name]` 缺失时回退 destructive Callout；`Suspense` 占位 `PreviewSkeleton`。