# 首页与展示页壳（app/components/home-shell.tsx）

做什么：首页与展示页壳——首页、404 页与工具页共用的整页滚动外壳（与文档页的满窗 grid 壳分开）。

## 组合

- [docs-search](./docs-search.md) — 使用其 `useSearchHotkey`、`DocsSearchDialog`
- [shell-header](./shell-header.md) — 使用其 `ShellHeader`

## 步骤

- 层：界面域·壳层——首页、404 页与工具页共用的整页滚动外壳（与文档页的满窗 grid 壳分开）。
- 导出 `HomeShell`：props 为 `locale` / `children`；整页 `flex min-h-screen flex-col`，顶栏挂 `ShellHeader`（`showSearch`），搜索对话框同挂，中间 `main` 随内容整页滚动（非文档页的 window 滚动模型），页脚版权 + 「文档」与「颜色工具」两个文字链。
- 页脚文字链经 `toSchemeHref` 留在本车道——是首页与 404 页的文档入口、颜色工具的稳定入口；与颜色工具页头的「返回」语义不重复，见 `.agents/docs/blueprints/app/components/docs-shell.md`。
- 文案收在文件头 `LABELS`（`.agents/docs/blueprints/app/lib/i18n.md`），按 `labelsOf(locale)` 索引。
