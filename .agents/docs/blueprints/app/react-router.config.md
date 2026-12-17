# 站点路由与预渲染（react-router.config.ts）

做什么：站点路由与预渲染——SPA 模式（`ssr: false`）+ 预渲染：进 `paths` 的每条路径在 `build/client/<路径>/index.html` 落一份静态 HTML，未命中的路由回退 `__spa-fallback.html` 客户端渲染。

## 步骤

- 模式：同「做什么」。
- 四条车道同规则入 `paths`：
  1. 文档树全量预渲染：四车道各自的 `/[前缀/]:lang/docs` 首页与每篇 `content/docs/**/*.mdx` 对应的 `/[前缀/]:lang/docs/<slug>`。
  2. 四条车道首页同规则预渲染：minimal `/:lang`、neo-brutalist `/neo/:lang`、flat-minimal `/flat/:lang`、neon-gradient `/neon/:lang`。
  3. showcase 车道页（四案 `/[前缀/]:lang/showcase/:slug`）不预渲染，走 SPA 回退。
  4. 颜色工具四道（`/[前缀/]:lang/tools/color`）与 showcase 同待遇，不预渲染，走 SPA 回退。
  5. 站点级页面随 minimal 车道：`/:lang/api/search` 与 llms 三件（`llms.txt` / `llms-full.txt` / `llms.mdx/docs/**`）。
- 文档 slug 由文件名推导：`*.zh.mdx` 归 zh 车道、默认 en；`index.mdx` 吃目录路径；同一篇文档产出 minimal 与三个风格车道共四份预渲染页。
- 车道完整性门禁 `scripts/check-lane-routes.mjs` 以 `STYLE_TEMPLATES` 为单一事实源，核对首页 / docs / showcase / tools/color 四条车道在 `routes.ts`、预渲染 paths 与 `LANE_HREF` 中齐全，缺一报错，挂 `types:check`；主题编辑器不再是独立页面族（即默认车道 showcase 页 `/:lang/showcase/custom`），`LANE_HREF` 不放行 `tools/appearance`。

### 本地静态预览（scripts/preview-static.mjs）

1. `vite preview` 把未知路径回落到预渲染首页 `index.html`（每页用首页 DOM 水合文档页组件树的假象）；构建产物真正的回退约定是 `__spa-fallback.html`。
2. `scripts/preview-static.mjs` 按产物回退约定伺服 `build/client/`：请求先按路径精确命中文件（目录补 `index.html`）；未命中且带扩展名 → 404；未命中且无扩展名 → 回落 `__spa-fallback.html`。
3. 只读伺服（GET / HEAD），`Cache-Control: no-store`，路径穿越（resolve 后逃出 `build/client/`）直接 403；端口缺省 4180（`--port=` 或 `PORT` 覆盖），与 dev 的 5199 不抢位。
4. 接线：`package.json` 的 `preview:static` = `node scripts/preview-static.mjs`，手动运行，不挂 postbuild。
5. 回退文件名 `__spa-fallback.html` 是脚本与本蓝图共享约定——react-router 升级若改产物名，脚本与蓝图同批改。