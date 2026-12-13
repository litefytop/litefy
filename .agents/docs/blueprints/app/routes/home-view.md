# 首页主体（routes/home-view.tsx）

做什么：四条车道共用一份的首页主体——`HomeRoute` 组件与 `homeContent` 双语文案都在本文件，车道差异由各薄路由文件自答（样式入口、canonical 前缀），主体不重复实现、不在各道分支判定车道。

## 组合

- [docs-shell](../components/docs-shell.md) — `HomeShell` 页面壳：顶栏、页脚工具区与主题状态
- [style-switch-card](../components/style-switch-card.md) — 默认车道 hero 右栏的「切换风格」引导卡
- [showcase-card](../components/showcase-card.md) — 三条预设车道 hero 右栏的车道入口卡
- [i18n](../lib/i18n.md) — 站点默认语言与非法语言回显口径

## 步骤

1. hero 右栏按当前车道二选一（模板取 `findStyleTemplateByPath(pathname)`，单卡直渲，hero 自身不轮播、无翻页器）：默认车道放「切换风格」引导卡 `StyleSwitchCard`（卡体是预设首页缩略图的循环画廊，由该卡自带 `Pager` 承担，属卡内结构）；三条预设车道保留本车道 `ShowcaseCard`，整卡链向本车道 showcase 页。默认车道没有 showcase，观感发现由引导卡承担。
2. hero 双 CTA：primary **查看组件** → 本车道 `/docs/overview`，outline **查看模板** → 本车道 `/docs/templates`；文案对仗，两链经 `toSchemeHref` 保留车道前缀。模板是首页直达的场景入口；颜色工具不在 hero 露出，经页脚「颜色工具」与文档侧栏进入。移动端两按钮 flex-wrap，不新增第三按钮以免顶栏/首屏拥挤。
3. 文字色配对（`.agents/skills/site-shell/references/contrast.md`）：hero 表面区与 ShowcaseCard 读 `muted-foreground`；下方步骤区回到画布，说明、步骤标签与正文读 `foreground`；删除已不存在的 `text-on-surface`。
4. 语言守卫（SPA 模式 `ssr: false`，直连未预渲染路径时守卫落在组件内）：`:lang` 段命中方案前缀（`SCHEME_PREFIXES` 存带斜杠形态 `/neo`，与 `:lang` 段比较需去斜杠）时挂载后 `navigate` 重定向进该车道站点默认语言首页（`/neo` → `/neo/zh`、`/flat` → `/flat/zh`、`/neon` → `/neon/zh`，replace）；未知语言钳到站点默认语言（中文）渲染，合法语言原样。
