# 顶栏与悬浮工具组（app/components/shell-header.tsx）

做什么：顶栏与悬浮工具组——文档页与首页/展示页共用的顶栏、窄档悬浮钮组、语言切换。

## 组合

- [appearance-panel](./appearance-panel.md) — 使用其 `AppearancePanel`
- [docs-search](./docs-search.md) — 使用其 `DocsSearchTrigger`

## 步骤

- 层：界面域·壳层——文档页与首页/展示页共用的顶栏、窄档悬浮钮组、语言切换。
- 导出：`ShellHeader`（顶栏）、`ShellFloatingBar`（窄档悬浮工具组）、`swapLocale`（语言跳转路径换算）；`LangSwitch` 是文件内实现，顶栏与侧栏页脚各挂一枚。
- `swapLocale(pathname, locale)`：用 `schemePrefixOf` 取当前车道前缀、`stripSchemePrefix` 去前缀后替换 `/en|/zh` 段，切语言保留当前路径与观感车道。
- `LangSwitch`：按钮显示**目标**语言名（`LANGUAGES = [{ zh, 中文 }, { en, English }]` 常量，非文案字典），图标随当前语言切 `Letters / Languages`，点击经 `swapLocale` 导航。
- `ShellHeader`：`sticky top-0 z-40` 顶栏铺 `bg-muted`；站点标识（logo + `appName`）链当前车道首页、空间不足时文字截断而 logo 不缩；右侧按宿主 `showSearch` 挂 `DocsSearchTrigger`（`compactOnMobile` 窄档收 44×44 图标）、外观按钮与语言按钮恒挂。验收下限 320px 视口。
- `ShellFloatingBar`：窄档与桌面侧栏收起时的侧栏/搜索连接钮组，fixed `top-4 left-4 z-40`，两枚 outline 图标钮首尾相连（`[&>*+*]:-ms-px` + 两端圆角），由宿主在横幅可见时不渲染、桌面侧栏展开时传 `lg:hidden`；`role="group"` 与无障碍名走文件头 `LABELS`。
- 顶栏**不承载**「文档」「颜色工具」文字入口——文字入口归页面域（`.agents/docs/blueprints/app/components/docs-shell.md`）。
- 文案收在文件头 `LABELS`（`.agents/docs/blueprints/app/lib/i18n.md`），按 `labelsOf(locale)` 索引。
