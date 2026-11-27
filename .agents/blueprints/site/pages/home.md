# 首页路由（routes/home.tsx · routes/neo-home.tsx · routes/flat-home.tsx · routes/neon-home.tsx ↔ /[前缀/]:lang）

- 四条车道同页：页面主体只在 `home-view.tsx` 一份（`HomeRoute` 与 `HomeContent`），每道一个薄路由文件，只 link 本道唯一样式入口（minimal `app/global.css`、neo `routes/neo-site.css`、flat `routes/flat-site.css`、neon `routes/neon-site.css`）、给出带车道前缀的 canonical（minimal 前缀为空）与 robots；主体不重复实现，也不在各道分支判定车道。
- hero 右栏固定为当前车道的 showcase 预览卡：模板取 `findStyleTemplateByPath(pathname)`，`ShowcaseCard` 单卡直渲（不轮播、无翻页器），整卡链向本车道 showcase 页；其他方案的发现走外壳 StyleSelect 与 styles 文档页，首页不承载。
- hero 双 CTA：primary 查看组件 → 本车道 `/docs/overview`，outline **颜色工具** → 本车道 `/tools/color`；两链经 `toSchemeHref` 保留车道前缀。颜色工具是首页直达的能力入口（原「阅读文档」CTA 让位；文档仍可经「查看组件」进入的 docs/overview 与侧栏到达）。移动端两按钮 flex-wrap，不新增第三按钮以免顶栏/首屏拥挤。
- 文字色配对（`site/shell/contrast.md`）：hero 表面区与 ShowcaseCard 读 `surface-fg`；下方步骤区回到画布，说明、步骤标签与正文读 `foreground`；删除已不存在的 `text-on-surface`。
- 语言守卫（SPA 模式 `ssr: false`，直连未预渲染路径时 loader/clientLoader 不参与首屏水合，守卫落在组件内）：`:lang` 段命中方案前缀（`SCHEME_PREFIXES` 存带斜杠形态 `/neo`，与 `:lang` 段比较需去斜杠）时挂载后 `navigate` 重定向进该车道站点默认语言首页（`/neo` → `/neo/zh`、`/flat` → `/flat/zh`、`/neon` → `/neon/zh`，replace）；未知语言钳到站点默认语言（中文）渲染，合法语言原样；meta 的 canonical 与 og:locale 使用钳制后的语言。
