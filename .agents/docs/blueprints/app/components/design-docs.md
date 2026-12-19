# 车道设计文档入口（app/components/design-docs.tsx）

做什么：智能体接入页「设计语言文件」的原文地址行——显示当前车道 design.md 的完整地址，点击新窗口打开原文，不做页内预览、不做按钮。

## 组合

- [style-templates](../lib/style-templates.md) — 使用其 `findStyleTemplateByPath`、`schemeDir`

## 步骤

- 层：界面域·交互件。
- 数据：方案经 `findStyleTemplateByPath(pathname)` 取当前车道，地址为 `https://litefy.top/r/app/ui/schemes/<方案目录>/design.md`（公开原文镜像），不走页内源码预览；无方案名、无描述、不硬编码任何风格事实。
- 渲染：段落包 `<a target="_blank" rel="noreferrer">`，链接文字即完整地址，走 `.typography` 正文链接样式；`className` 透传，不加 `not-typography`、不使用按钮样式与图标。