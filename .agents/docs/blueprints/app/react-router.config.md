# 站点路由与预渲染（react-router.config.ts）

做什么：站点路由与预渲染——SPA 模式（`ssr: false`）+ 预渲染：进 `paths` 的每条路径在 `build/client/<路径>/index.html` 落一份静态 HTML，未命中的路由回退 `__spa-fallback.html` 客户端渲染。

## 步骤

- SPA 模式（`ssr: false`）+ 预渲染：进 `paths` 的每条路径在 `build/client/<路径>/index.html` 落一份静态 HTML，未命中的路由回退 `__spa-fallback.html` 客户端渲染。
- 四条车道同规则入 `paths`，不出现单案特殊待遇：
  1. 文档树全量预渲染：minimal、neo-brutalist、flat-minimal、neon-gradient 各自的 `/[前缀/]:lang/docs` 首页与每篇 `content/docs/**/*.mdx` 对应的 `/[前缀/]:lang/docs/<slug>`——flat-minimal 与 neon-gradient 与 neo-brutalist 同待遇
  2. 四条车道首页同规则预渲染：minimal `/:lang`、neo-brutalist `/neo/:lang`、flat-minimal `/flat/:lang`、neon-gradient `/neon/:lang`
  3. showcase 车道页（四案 `/[前缀/]:lang/showcase/:slug`）不预渲染，走 SPA 回退
  4. 颜色工具四道（`/[前缀/]:lang/tools/color`）与 showcase 同待遇，不预渲染，走 SPA 回退
  5. 站点级页面随 minimal 车道：`/:lang/api/search` 与 llms 三件（`llms.txt` / `llms-full.txt` / `llms.mdx/docs/**`）
- 文档 slug 由文件名推导：`*.zh.mdx` 归 zh 车道、默认 en；`index.mdx` 吃目录路径；同一篇文档同时产出 minimal 与三个风格车道共四份预渲染页。
- 车道完整性门禁 `scripts/check-lane-routes.mjs` 以 `STYLE_TEMPLATES` 为单一事实源，核对首页 / docs / showcase / tools/color 四条车道在 `routes.ts`、预渲染 paths 与 `LANE_HREF` 中齐全，缺一报错，挂 `types:check`；主题编辑器不再是独立页面族——它就是默认车道 showcase 页（`/:lang/showcase/custom`，用户定 2026-12-11），`LANE_HREF` 亦不再放行 `tools/appearance`。

### 本地静态预览（scripts/preview-static.mjs，用户定 2026-12-11）

1. 背景定论（#418）：`vite preview` 把未知路径回落到预渲染首页 `index.html`，导致每页用首页 DOM 水合文档页组件树——排查时被这个假象误导；构建产物里真正的回退约定是 `__spa-fallback.html`（react-router 的 SPA fallback 文件）。
2. `scripts/preview-static.mjs` 按产物自身的回退约定伺服 `build/client/`：请求先按路径精确命中文件（目录补 `index.html`）；未命中且路径带扩展名 → 404（缺失资源不伪装成 HTML）；未命中且无扩展名（路由路径）→ 回落 `__spa-fallback.html`。#418 的「首页 DOM 水合文档页」误判由此根除。
3. 只读伺服（GET / HEAD），`Cache-Control: no-store`，路径穿越（resolve 后逃出 `build/client/`）直接 403；端口缺省 4180（`--port=` 或 `PORT` 覆盖），与 dev 的 5199 / vite preview 不抢位。
4. 接线：`package.json` 的 `preview:static` 脚本 = `node scripts/preview-static.mjs`，紧跟 `react-router build` 手动运行，不挂 postbuild（预览是显式动作，不随每次构建自动起服务）。
5. 回退文件名 `__spa-fallback.html` 是本脚本与本蓝图共享的约定——react-router 升级若改产物名，脚本与蓝图同批改。
