# 文档搜索入口（app/components/docs-search.tsx）

做什么：文档搜索的轻量层——侧栏搜索入口、顶栏搜索入口、Ctrl K 快捷键、对话框懒包装与首屏后后台预热调度；搜索对话框重件归 `docs-search-dialog.md`，搜索索引路由归 `app/routes/`。

## 组合

- [cn](../ui/utils/cn.md) — 使用其 `cn`
- [site-skin](./site-skin.md) — 使用其 `useSiteSkin`

## 步骤

- 层：界面域·壳层。
- `DocsSearchTrigger` 三槽恒排：搜索图标、文字标签、键帽（`kbd` 工具类）。键帽挂 `pointer-coarse:hidden`；文字标签默认任何断点显示。指针移入与聚焦即调 `preloadDocsSearch(locale)` 提前起加载。
- `compactOnMobile`：仅顶栏调用传入——文字标签与键帽 <sm 隐藏，按钮由调用方类收成 44×44 图标态（`max-sm:aspect-square max-sm:justify-center max-sm:px-0 sm:w-64`）；侧栏与抽屉不传。
- 文案随 `locale` 双语（aria-label 与 title 同步），常量 `LABELS` 导出给对话框重件共用；`useSearchHotkey` 全局监听 Ctrl/Cmd+K，输入件聚焦时不拦截。
- 首屏零负担：`docs-search.tsx` 不静态引入 Orama / mandarin 分词器 / fumadocs 搜索客户端，壳层拿到的 `DocsSearchDialog` 是懒包装——未加载时返回 `null`，核心组件经动态 `import("./docs-search-dialog")` 分成独立代码块。
- 首屏后后台预热：壳层挂载 `DocsSearchDialog` 后在首屏结束触发一次——`document.readyState === "complete"`（否则等 `load` 事件，2.5s 未触发则兜底开始）→ 双 `requestAnimationFrame` → `requestIdleCallback({ timeout: 1500 })`（无 rIC 环境回退 200ms `setTimeout`）；回调先 `preloadDocsSearch(locale)`（动态导入核心块并调 `warmDocsSearch(locale)` 拉索引建内存库），完成后把核心组件挂载待命（closed），同一 locale 的预热 Promise 模块级复用，失败清缓存可重试。
- 打开即现：预热完成后打开对话框只切 `open`，零加载零等待；用户在预热完成前打开（含快捷键）时立即触发同一预热 Promise 并挂载核心，索引请求与预热共用 fumadocs 模块级缓存；动态块加载失败时重置缓存以便下次重试。
- 对话框核心的 props 约定：`open` / `onOpenChange` / `locale` / 可选 `tree`（类型 `DocsSearchDialogProps` 由本文件导出）。