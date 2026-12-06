# 站点路由与预渲染（react-router.config.ts）

- SPA 模式（`ssr: false`）+ 预渲染：进 `paths` 的每条路径在 `build/client/<路径>/index.html` 落一份静态 HTML，未命中的路由回退 `__spa-fallback.html` 客户端渲染。
- 四条车道同规则入 `paths`，不出现单案特殊待遇：
  1. 文档树全量预渲染：minimal、neo-brutalist、flat-minimal、neon-gradient 各自的 `/[前缀/]:lang/docs` 首页与每篇 `content/docs/**/*.mdx` 对应的 `/[前缀/]:lang/docs/<slug>`——flat-minimal 与 neon-gradient 与 neo-brutalist 同待遇
  2. 四条车道首页同规则预渲染：minimal `/:lang`、neo-brutalist `/neo/:lang`、flat-minimal `/flat/:lang`、neon-gradient `/neon/:lang`
  3. showcase 车道页（四案 `/[前缀/]:lang/showcase/:slug`）不预渲染，走 SPA 回退
  4. 颜色工具四道（`/[前缀/]:lang/tools/color`）与 showcase 同待遇，不预渲染，走 SPA 回退
  5. 独立配色页四道（`/[前缀/]:lang/tools/appearance`）与颜色工具同待遇，不预渲染，走 SPA 回退
  6. 站点级页面随 minimal 车道：`/:lang/api/search` 与 llms 三件（`llms.txt` / `llms-full.txt` / `llms.mdx/docs/**`）
- 文档 slug 由文件名推导：`*.zh.mdx` 归 zh 车道、默认 en；`index.mdx` 吃目录路径；同一篇文档同时产出 minimal 与三个风格车道共四份预渲染页。
- 车道完整性门禁 `scripts/check-lane-routes.mjs` 以 `STYLE_TEMPLATES` 为单一事实源，核对首页 / docs / showcase / tools/color / tools/appearance 五条车道在 `routes.ts`、预渲染 paths 与 `LANE_HREF` 中齐全，缺一报错，挂 `types:check`。
