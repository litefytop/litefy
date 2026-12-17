# useMotionPreference（app/ui/utils/use-motion-preference.ts）

做什么：useMotionPreference——公开 hook，通过 utils 与 UI 根出口导出，返回 `{ mode, systemReduced, reduced, setMode }`。

## 步骤

- `mode` 为 `system | reduce | full`，默认 `system`，持久化键 `motion-preference-storage`；`system` 跟随 `prefers-reduced-motion`，`reduce` 强制 `true`，`full` 强制 `false`，`reduced` 是合并结果。
- 模块级 store 用 `useSyncExternalStore` 订阅；系统媒体变化时更新快照；服务端快照为 `system + true`，挂载后读存储与浏览器实际值。
- 设置模式时把 `data-motion`（`system` / `reduce` / `full`）写到根元素供皮肤 CSS 选择；不改系统设置。
- `systemReduced` 是系统原始值，`reduced` 是合并结果；Banner 与 `useSpin` 使用 `reduced`。
- 安装与 API 正本：`content/docs/utils/use-motion-preference.zh.mdx`；用户入口引外观面板与 `motion` 文档页。
- Banner 契约见 `../components/banner.md`；皮肤响应见两套 `index.css` 与 `neo-showcase.css`。皮肤现存 `motion-safe:` 变体只看系统值（应用设 `full` 而系统要求减少时仍会隐藏），改前先定覆盖方案。