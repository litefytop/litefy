# Sidebar 皮肤（app/ui/skins/sidebar.tsx）

1. 根：全高纵向列（`flex flex-col h-full`），`bg-background` 背景色（用户定 2026-12-05：顶栏与侧栏同属 bar 面，一律 `background`，最外层画布留 `muted`，取代早前 `bg-muted`）；文字色继承消费方配对（文档壳消费方挂 `text-muted-foreground`）；中列滚动由消费方 `flex-1`，工具条落尾；不描边、不叠阴影——bar 的边线是页面布局决定，皮肤不越权。
2. 收起态：`data-[open=false]` 直接 `hidden`（从不做宽度动画）；定位与尺寸归消费方 `className`。
3. 专属令牌：无。
