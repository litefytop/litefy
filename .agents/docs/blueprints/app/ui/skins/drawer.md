# Drawer 皮肤（app/ui/skins/drawer.tsx）

做什么：Drawer 皮肤——dialog 元素即全视口透明滚动壳——`h-dvh w-full max-w-none max-h-none m-0 border-0 bg-transparent p-0 outline-none` + `overflow-y-auto overflow-x-hidden` + `overscroll-behavior: contain`，`[scrollbar-width:none]` 隐藏壳自身滚动条；`group/drawer` 标记承载业务 `data-duration` 档。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [drawer](../components/drawer.md) — 使用其 `Drawer`、`DrawerProps`、`DrawerPlacement`、`DrawerSize` 等

## 步骤

1. 壳（root）：全视口透明滚动壳 + `overscroll-behavior: contain` 断链滚轮 / 触摸（≥1px 可滚区间由 stage 提供）；`group/drawer` 承载业务 `data-duration` 档。backdrop 遮罩为平色蒙层，底色走 veil 档——不挂 backdrop-blur。
2. 门控策略：prop 驱动的离散变体（placement / size / orientation）走 JS 选择（槽位表，合并串只含当前变体）；运行期状态（`data-static`、业务 `data-duration`）保留 CSS 门控免重渲染。禁动态修改令牌值：不写 `[--x:…]` 设值类，主轴语义尺寸用固定 rem 档，不随 `--spacing` 缩放。
3. 定界层（stage）：`grid h-[calc(100dvh+1px)] w-full` + 按 placement JS 选对齐——left `items-stretch justify-items-start`、right `items-stretch justify-items-end`、top `items-start justify-items-stretch`、bottom `items-end justify-items-stretch`；不声明 pointer-events——透明满幅 stage 即背景点击面，遮罩由原生 `::backdrop` 提供，背景关闭由骨架判 `target === stage`。
4. 面板（wrapper）：流内网格项，不声明 pointer-events；`@container flex min-w-0 min-h-0 overflow-hidden rounded-lg` + `border-frame border-border bg-popover text-popover-fg shadow-elevated`；主轴按 placement × size JS 选择固定 rem 档——横向 `w-[20rem]`(sm) / `w-[24rem]`(md) / `w-[32rem]`(lg) 配 `max-w-[80vw]`，纵向 `h-[20rem]` / `h-[24rem]` / `h-[32rem]` 配 `max-h-full`；交叉轴拉满 `h-full`(左右) / `w-full`(上下)。固定 rem 档可被拖拽内联尺寸覆盖（受 max 档钳制），不设固定最小宽度；flex 方向随 placement JS 选择（left `flex-row-reverse`、right `flex-row`、top `flex-col-reverse`、bottom `flex-col`）；位移动画由骨架 WAAPI 驱动；时长令牌 `data-[static]:duration-md data-[static]:ease-frame` + `group-data-[duration=sm|lg]:data-[static]:duration-sm!/lg!` 保留 CSS 门控（仅静止态），不挂 `transition-transform`。
5. 把手（drag）：`flex shrink-0 items-center justify-center before:content-[''] before:rounded-sm` + 按 orientation JS 选择——horizontal `h-full w-4 border-x-frame border-x-border before:h-12 before:w-1`、vertical `h-4 w-full border-y-frame border-y-border before:h-1 before:w-12`。
6. 内容：`flex min-h-0 min-w-0 flex-1 flex-col overflow-auto text-base leading-body`，不设内边距；vertical 时 JS 选择追加 `items-center`。
7. 焦点：面板是非交互容器，不挂焦点样式（禁 `group-focus-visible`）；焦点可见性由 dialog 根内可聚焦件各自挂 `focus-visible:focus-ring`。
8. 专属令牌：无（`--litefy-pane-size` 已废）。
9. 导出 `drawerSurfaceClasses(placement, size)`：壳 / stage / 面板 / 把手 / content 类串解析为对象（`root` / `stage` / `wrapper` / `drag` / `content`），供组合皮肤复用。