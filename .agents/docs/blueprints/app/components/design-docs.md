# 车道设计文档展示（app/components/design-docs.tsx）

做什么：车道设计文档展示——智能体接入页「当前车道 design.md」的代码块直出（blueprint 引用见 `docs-writing` 技能 `references/pages/guide.md` §3）。

## 组合

- [source](./source.md) — 使用其 `CodeSource`、`UI_ROOT`

## 步骤

- 层：界面域·交互件——智能体接入页「当前车道 design.md」的代码块直出（blueprint 引用见 `docs-writing` 技能 `references/pages/guide.md` §3）。
- 数据：方案经 `findStyleTemplateByPath(useLocation().pathname)` 取当前车道，路径恒为 `app/ui/schemes/<方案目录>/design.md`；源码经 `CodeSource`（rawFiles glob `schemes/*/design.md`）直接展示，无方案名、无描述、无预览/下载链接——不硬编码任何风格事实。
- 外观与高度消费方接管：`className` 透传 `CodeSource`。
