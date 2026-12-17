# 首页主体（routes/home-view.tsx）

做什么：四条车道共用一份的首页主体——`HomeRoute` 组件与 `homeContent` 双语文案都在本文件，车道差异由各薄路由文件自答（样式入口、canonical 前缀），主体不重复实现、不在各道分支判定车道。

## 组合

- [docs-shell](../components/docs-shell.md) — `HomeShell` 页面壳：顶栏、页脚工具区与主题状态
- [style-switch-card](../components/style-switch-card.md) — 默认车道 hero 右栏的「切换风格」引导卡
- [showcase-card](../components/showcase-card.md) — 三条预设车道 hero 右栏的车道入口卡
- [i18n](../lib/i18n.md) — 站点默认语言与非法语言回显口径

## 步骤

1. hero 右栏按当前车道二选一（模板取 `findStyleTemplateByPath(pathname)`，单卡直渲，hero 自身不轮播、无翻页器）：默认车道放 `StyleSwitchCard`（卡体是预设首页缩略图的循环画廊，属卡内结构）；三条预设车道放本车道 `ShowcaseCard`，整卡链向本车道 showcase 页。
2. hero 双 CTA：primary 查看组件 → 本车道 `/docs/overview`，outline 查看模板 → 本车道 `/docs/templates`；两链经 `toSchemeHref` 保留车道前缀。颜色工具不在 hero 露出，经页脚「颜色工具」与文档侧栏进入。移动端两按钮 flex-wrap，不新增第三按钮。
3. 文字色配对（`.agents/skills/write-site-shell/references/contrast.md`）：hero 表面区与 ShowcaseCard 读 `muted-fg`；下方步骤区回到画布，说明、步骤标签与正文读 `foreground`；不存在 `text-on-surface`。
4. 语言守卫（SPA 模式 `ssr: false`）：`:lang` 段命中方案前缀（`SCHEME_PREFIXES` 存带斜杠形态 `/neo`，比较需去斜杠）时挂载后 `navigate` 重定向进该车道站点默认语言首页（`/neo` → `/neo/zh`、`/flat` → `/flat/zh`、`/neon` → `/neon/zh`，replace）；未知语言钳到站点默认语言（中文）渲染，合法语言原样。