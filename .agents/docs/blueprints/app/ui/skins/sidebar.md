# Sidebar 皮肤（app/ui/skins/sidebar.tsx）

做什么：Sidebar 皮肤——全高纵向列（`flex flex-col h-full overflow-hidden`），`bg-muted` 背景色——消费方随根挂 `text-muted-fg` 配对（见 `schemes/elevation.md` 选色与配对律第 8 条）；中列滚动由消费方 `flex-1`，工具条落尾；不描边、不叠阴影。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`
- [sidebar](../components/sidebar.md) — 使用其 `Sidebar`、`SidebarProps`

## 步骤

1. 根：同「做什么」。
2. 收起态：`data-[open=false]` 直接 `hidden`（不做宽度动画）；定位与尺寸归消费方 `className`。
3. 专属令牌：无。