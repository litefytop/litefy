# ComponentPreview 舞台（app/components/component-preview.tsx）

做什么：组件 demo 的展示舞台（`展示` / `查看源码` 页签的 preview 面板内容），demo 以普通组件直接渲染在文档流里（不做 iframe 隔离——浮层属页面层，响应式验证由开发者缩放浏览器窗口完成）。展示与源码两页签同尺寸（统一 4:3，取两页签较大者；用户定 2026-12-16），与安装卡同比例。

## 组合

- [docs-codeblock](./docs-codeblock.md) — 使用其 `CodeStage`
- [i18n](../lib/i18n.md) — 使用其 `siteDefaultLanguage`

## 步骤

- 根容器 `component-preview-container my-4 not-typography w-full @container`，可带 `description` 段落；`figure` 描边圆角 `overflow-hidden rounded-xl border`。
- 舞台（preview 面板）：`flex aspect-[4/3] w-full overflow-auto bg-background p-2 *:m-auto *:min-w-0`——所有断点统一 4:3 定窗（与源码页 CodeStage 的 4:3 同高同宽），内容居中、超高或超宽时舞台内滚动。
- 源码页（code 面板）：首次点开才懒加载 demo 源码，加载前显示提示文案；`CodeStage` 走 `.code-stage` 的 4:3 定窗 + `code-stage-scroll` 内滚——与展示页外框等高，切换页签布局不跳。
- 页签：`Tabs` 取 `flex-col-reverse`（页签条在舞台下方），`panelClassName="min-h-0 overflow-hidden"`、`scroller` 居中、`unmountOnHide={false}` 保留源码页状态；`hideCode` 时只渲染舞台不挂 Tabs。
- 懒加载：`getLazyDemo` 缓存 `lazy()` 组件，`getDemoSource` 缓存源码 Promise；`demos[name]` 缺失时回退 destructive Callout；`Suspense` 占位 `PreviewSkeleton`。