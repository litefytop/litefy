# 路由登记（app/routes.ts）

做什么：react-router 的整站路由登记表——四条车道（minimal 无前缀 / neo / neon / flat）的 home、docs、showcase、tools-color 加 llms 三管线与兜底 404，`satisfies RouteConfig` 纯声明零逻辑。

## 组合

- [home](routes/home.md) — 车道首页薄路由（minimal 及三车道同构）
- [docs](routes/docs.md) — 车道文档薄路由
- 车道寻址律：`{lane}/:lang/...` 前缀即车道（minimal 为空），逐行登记进 routes.ts，与车道蓝图一一镜像

## 步骤

1. minimal 车道：`""` 首页、`:lang` home、`:lang/docs/*`、`:lang/showcase/:slug`、`:lang/tools/color`、`:lang/api/search`。
2. 三预设车道（neo / neon / flat）：同构四条，仅路径前缀不同——换车道即换整组路由前缀，不加分支。
3. LLM 管线：`:lang/llms.txt`、`:lang/llms-full.txt`、`:lang/llms.mdx/docs/*` 三条挂 llms 域。
4. 兜底：`*` 挂 not-found——一切未匹配路径进 404 页。