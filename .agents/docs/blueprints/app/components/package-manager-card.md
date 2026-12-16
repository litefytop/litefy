# 包管理器命令卡（app/components/package-manager-card.tsx）

做什么：CLI 安装文档（installation.mdx / installation.zh.mdx）的命令卡，shadcn PackageManagers 复刻件；消费皮肤 Tabs `line` 变体组装。组件文档安装模块（`.agents/docs/blueprints/app/components/installation.md`）与纵向命令列表（`.agents/docs/blueprints/app/components/package-manager-tabs.md`）不受影响。

## 组合

- [i18n](../lib/i18n.md) — 使用其 `siteDefaultLanguage`

## 步骤

- 外层 `relative my-4` 圆角描边卡（`overflow-hidden rounded-xl border bg-background`）；Tabs 取 `variant="line"`（用户定 2026-12-16），条自答底部分隔线与激活项主色标示线，条上只叠 `pe-12 ps-11` 给左侧终端图标与右侧复制钮留位，不再铺 `bg-muted` 底。
- Tabs 选项为 npm / yarn / pnpm / bun 四个包管理器，`value` 受控于本地 `active`；每项内容是一行等宽命令 `prefix + command`（npm `npx `、yarn `yarn dlx `、pnpm `pnpm dlx `、bun `bunx --bun `）。
- 左侧 `Terminal` 图标与右侧复制钮绝对定位在命令条中线上，复制写剪贴板成功后图标换对勾两秒，失败静默；可访问名随路由语言「复制命令 / Copy command」。
- 无障碍：`labelsOf("tabsScroll", locale)` 透传横向滚动条的上一项 / 下一项可访问名。