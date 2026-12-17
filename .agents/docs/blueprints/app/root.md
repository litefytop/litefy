# 根路由模块（app/root.tsx）

做什么：根路由模块——`<html lang>` 缺省站点默认语言（见 i18n 蓝图）；`<BrowserSupportGate>` 内包 `<Suspense fallback={<HydrateFallback />}>` 兜路由模块懒加载的 Suspense 窗口。

## 组合

- [browser-support-notice](./components/browser-support-notice.md) — 使用其 `BrowserSupportGate`
- [i18n](./lib/i18n.md) — 使用其 `siteDefaultLanguage`
- [style-derive](./lib/style-derive.md) — 使用其 `apply`、`clear`、`CUSTOM_STYLE_KEY`、`readSnapshot` 等
- [style-boot](./lib/style-boot.md) — 使用其 `CUSTOM_STYLE_BOOT_SCRIPT`

## 步骤

- Layout：同「做什么」。
- CustomStyleSync：按当前路由把 `custom-style` 快照挂成 / 撤下 `<style id="custom-style-layer">`（自定义槽 `apply`，预设车道 `clear`），路由变化与 `storage` 事件时重算；不读主题 mode。详见 `lib/style-derive.md`。
- 首屏防闪：`<head>` 内联 `style-boot` 的 `CUSTOM_STYLE_BOOT_SCRIPT`（读快照 → 同一派生律生成 `:root` + `.dark` 两段 CSS → 建出同一枚覆盖层 `<style>`），绘制前完成，不改 HTML 属性，水合不报错。
- 路由模块导出 `HydrateFallback`，复用 `app/components/hydrate-fallback.tsx` 骨架屏：四条 docs 路由（docs、neo-docs、neon-docs、flat-docs）`clientLoader.hydrate = true`，router 水合未初始化窗口期渲染骨架屏；无 hydrating loader 的路由不受影响。
- serverMiddleware：首个路径段既非语言又非方案前缀的路径回 404；`/:lang/docs/**.md` 重定向 `/:lang/llms.mdx/docs/**/content.md`。
- ErrorBoundary：错误信息 + 返回所在车道首页链接。