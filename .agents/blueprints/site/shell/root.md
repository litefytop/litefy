# 根路由模块（app/root.tsx）

- Layout：`<html lang>` 缺省站点默认语言（见 i18n 蓝图）；`<BrowserSupportGate>` 内包 `<Suspense fallback={<HydrateFallback />}>` 兜路由模块懒加载的 Suspense 窗口
- RampSync：`useLocation` 变化时按当前车道的 `STYLE_TEMPLATES[].palettes` 把档位从 storage 写进根元素属性；清空仅针对**非当前车道独占的 attr**——四案共用全部三梯（`data-brand` / `data-muted` / `data-background`）时不清空，否则循环内后到的车道会抹掉先写入的档位（2026-12-03 修复：任何导航后主题色丢失的根因）。运行期换色的唯一接线点，纯数据驱动：方案新增一档只在 `style-templates.ts` 补一条 `PaletteConfig`，本模块不改
- 路由模块导出 `HydrateFallback`，复用 `app/components/hydrate-fallback.tsx` 骨架屏：四条 docs 路由（docs、neo-docs、neon-docs、flat-docs）`clientLoader.hydrate = true`，router 水合未初始化窗口期渲染骨架屏，不出现空白与框架默认开发者警告；无 hydrating loader 的路由不受影响
- serverMiddleware：首个路径段既非语言又非方案前缀的路径回 404；`/:lang/docs/**.md` 重定向 `/:lang/llms.mdx/docs/**/content.md`
- ErrorBoundary：错误信息 + 返回所在车道首页链接
