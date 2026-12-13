# 文档悬浮导航（app/components/floating-nav.tsx）

做什么：文档页四向悬浮钮组——回顶 / 到底 / 上一篇 / 下一篇；上一篇下一篇由 fumadocs 页面树算邻居，滚动定位走最近滚动根；仅桌面指针环境渲染。

## 组合

- [icons](./icons.md) — 使用其 `ChevronDown`、`ChevronLeft`、`ChevronRight`、`ChevronUp`
- [style-templates](../lib/style-templates.md) — 使用其 `stripSchemePrefix`、`toSchemeHref`
- [site-skin](./site-skin.md) — 使用其 `useSiteSkin`（`Button`、`buttonVariants`、`cn`）

## 步骤

- 桌面判定：`useSyncExternalStore` 订阅 `(pointer: fine) and (width >= 48rem)`——SSR 快照恒 false，不闪错位浮层。
- 邻居计算：`stripSchemePrefix` 归一当前路径后 `findNeighbour(tree, url)` 取前后页，跳转前经 `toSchemeHref` 留在当前车道。
- 滚动定位：回顶 / 到底在最近 `[data-scroll-root]`（缺省 `document.scrollingElement`）上 smooth 滚到 0 / scrollHeight。
- 提示：钮的 `title`/`aria-label` 由动作名 + 目标页名 + 快捷键拼装，文案中英双语随 `/zh` 前缀切换。