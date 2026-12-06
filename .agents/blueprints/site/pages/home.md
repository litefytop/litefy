# 首页路由（routes/home.tsx · routes/neo-home.tsx · routes/flat-home.tsx · routes/neon-home.tsx ↔ /[前缀/]:lang）

- 四条车道同页：页面主体只在 `home-view.tsx` 一份（`HomeRoute` 与 `HomeContent`），每道一个薄路由文件，只 link 本道唯一样式入口（minimal `app/global.css`、neo `routes/neo-site.css`、flat `routes/flat-site.css`、neon `routes/neon-site.css`）、给出带车道前缀的 canonical（minimal 前缀为空）与 robots；主体不重复实现，也不在各道分支判定车道。
- hero 右栏按当前车道二选一（模板取 `findStyleTemplateByPath(pathname)`，单卡直渲，hero 自身不轮播、无翻页器）：自定义槽（默认路由）放「切换风格」引导卡 `StyleSwitchCard`（见 `site/widgets/style-switch-card.md`，卡体是预设首页缩略图的循环画廊，由该卡自带 `Pager` 承担，属卡内结构）；三条预设车道保留本车道 `ShowcaseCard`，整卡链向本车道 showcase 页。默认车道没有 showcase，观感发现由引导卡承担。
- hero 双 CTA：primary **查看组件** → 本车道 `/docs/overview`，outline **查看模板** → 本车道 `/docs/templates`；文案对仗，两链经 `toSchemeHref` 保留车道前缀。模板是首页直达的场景入口；颜色工具不在 hero 露出，经页脚「颜色工具」与文档侧栏进入。移动端两按钮 flex-wrap，不新增第三按钮以免顶栏/首屏拥挤。
- 文字色配对（`site/shell/contrast.md`）：hero 表面区与 ShowcaseCard 读 `muted-foreground`；下方步骤区回到画布，说明、步骤标签与正文读 `foreground`；删除已不存在的 `text-on-surface`。
- 语言守卫（SPA 模式 `ssr: false`，直连未预渲染路径时 loader/clientLoader 不参与首屏水合，守卫落在组件内）：`:lang` 段命中方案前缀（`SCHEME_PREFIXES` 存带斜杠形态 `/neo`，与 `:lang` 段比较需去斜杠）时挂载后 `navigate` 重定向进该车道站点默认语言首页（`/neo` → `/neo/zh`、`/flat` → `/flat/zh`、`/neon` → `/neon/zh`，replace）；未知语言钳到站点默认语言（中文）渲染，合法语言原样；meta 的 canonical 与 og:locale 使用钳制后的语言。
