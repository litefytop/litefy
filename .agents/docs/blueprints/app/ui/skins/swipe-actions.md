# SwipeActions 皮肤（app/ui/skins/swipe-actions.tsx）

做什么：SwipeActions 皮肤——内容层表面铺 `bg-background` 配 `text-foreground`；行体与动作轨铺 `bg-muted` 配 `text-muted-fg`（见 `schemes/elevation.md`），行体加 `border-hair` 发丝描边。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [swipe-actions](../components/swipe-actions.md) — 使用其 `SwipeActions`、`SwipeActionsProps`

## 步骤

1. 动作配色走语义槽位、每色至多一次：次级钮按 `data-tone` 派语义对（`primary/info/success/warning` 底色配同系前景，悬停转同系 accent 悬停态并写配对前景）；destructive 提交块恒 `destructive` 对——提交钮静置继承轨道 `muted-fg`，悬停转 `destructive-hover` 背景与 `destructive-fg` 文字（见 `schemes/elevation.md`「选色与配对律」第 2 条）。变体按语义自动派色、不设 prop；骨架仅在动作带图标时渲染图标位。
2. 布局：动作轨 `absolute inset-0` 覆盖排布，收起态由骨架 `inert` + `aria-hidden` 裁剪；次级语义钮绝对定位（`data-direction` 定左右，浅 → 深 = primary → info → success → warning，第 i 个偏移 i × 动作宽），destructive 提交块满宽锚动作侧深端、提交钮 `var(--swipe-a)` 宽置于块的动作侧端；内容层 `relative z-10 flex h-full items-center gap-x-3 px-4` 吃满行宽；键盘胶囊平时视觉隐藏（clip-path），`focus-visible` 展开为胶囊（`bg-accent` 配 `text-foreground`）。
3. 几何：行高、动作宽、折叠时长读骨架内联变量 `--swipe-h` / `--swipe-a` / `--swipe-collapse`；行体不用圆角；根折叠态 `[data-phase=collapsing]` 与 `[data-phase=entering]` 同形，过渡走 `--swipe-collapse` + `ease-frame`，`motion-reduce:transition-none`。
4. 交互态：语义钮悬停转同系 accent 悬停态（并写 `accent-fg`）；按压轻微缩放（减动效档不缩）；拖拽中内容 `select-none`；不设抓取光标。
5. 提示箭头：内容层流内尾随子项（`shrink-0`、`size-4`、`[&_svg]:size-full`；`direction=right` 时 `order-first`），`text-muted-fg`，`data-open` / `data-dragging` / `data-disabled` 时隐藏；`motion-safe:animate-swipe-hint`（令牌 `--animate-swipe-hint` 声明在三案 `@theme inline`，5s 一循环；字帧 `swipe-hint-nudge` 动 `translate`，中点位移 `calc(var(--hint-nudge-x) / 2)`，方向经 `--hint-nudge-x` 随 `data-direction` 镜像），减动效档静止。
6. 折叠与阴影：根 `[data-phase=collapsing]` 与 `[data-phase=entering]` 高度过渡走 `--swipe-collapse` + `ease-frame`；行体承载面按各案可交互件律自答阴影；禁用（`data-disabled`）使用独立禁用类串，保留布局与阴影结构，颜色读 `disabled` / `disabled-fg`，`cursor-not-allowed`，不挂正常交互状态。
7. 专属令牌：`--animate-swipe-hint`。