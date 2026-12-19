# 包管理器命令卡（app/components/package-manager-card.tsx）

做什么：CLI 安装文档（installation / agents 指南页）的命令卡，shadcn PackageManagers 复刻件；消费皮肤 Tabs `line` 变体组装。组件文档安装模块（`installation.md`）与纵向命令列表（`package-manager-tabs.md`）不受影响。

## 组合

- [i18n](../lib/i18n.md) — 使用其 `siteDefaultLanguage`
- [site-skin](./site-skin.md) — 使用 `useSiteSkin()` 取 `Tabs`、`Button`、`cn`

## 步骤

- props：`command`（必填）、`className?`（经 `cn` 合并到外层根；默认 `my-4`，嵌在 GuideQuickStart / GuideCommands 卡内时传 `my-0` 压掉外边距）。
- 外层 `relative my-4` 圆角描边卡（`overflow-hidden rounded-xl border bg-background`）；Tabs 取 `variant="line"`，条自答底部分隔线与激活项主色标示线，条上只叠 `pe-12 ps-11` 给左侧终端图标与右侧复制钮留位，不铺 `bg-muted` 底。
- Tabs 选项为 npm / yarn / pnpm / bun，`value` 受控于本地 `active`；每项内容是一行等宽命令 `prefix + command`（npm `npx `、yarn `yarn dlx `、pnpm `pnpm dlx `、bun `bunx --bun `）。
- 左侧 `Terminal` 图标与右侧复制钮绝对定位在命令条中线上，复制成功后图标换对勾两秒，失败静默；可访问名随路由语言「复制命令 / Copy command」。
- 无障碍：`labelsOf("tabsScroll", locale)` 透传横向滚动条的上一项 / 下一项可访问名。