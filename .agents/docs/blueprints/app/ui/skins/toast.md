# Toaster 皮肤（app/ui/skins/toast.tsx）

做什么：Toaster 皮肤——`fixed top-8 left-1/2 -translate-x-1/2 z-100` + `w-full max-w-112 px-4` + 纵列 `gap-2` + `items-center` + `pointer-events-none` + 背景透明。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [toast](../components/toast.md) — 使用其 `Toaster`、`ToastItemProps`

## 步骤

1. 视口：顶部居中——`fixed top-8 left-1/2 -translate-x-1/2 z-100` + `w-full max-w-112 px-4` + `flex-col gap-2 items-center pointer-events-none` + 背景透明。原生 popover 的 UA 样式必须**四边显式中和**：`m-0` + `right-auto bottom-auto` + `bg-transparent` + `border-0` + `overflow-visible`。
2. 折叠堆叠（`data-stacked` + `data-depth`，骨架自答）：
   - 旧卡 `absolute top-0 left-0 right-0 mx-auto` + `origin-top` + `pointer-events-none` + `z-0`；最前一条（DOM 首位、`relative z-10`）压在上。
   - 探出量按层级：`depth=1` 上移 6px（`-translate-y-1.5`）+ `scale-[0.97]`，`depth=2` 上移 12px + `scale-[0.94]`。
   - `translate` / `scale` 走 `transition-[translate,scale] duration-md`；悬停展开时旧卡归位纵列。
   - 视口 `top-8` 给二级探出留余量。
3. 卡（提示卡）：单行轻条——`w-fit min-w-0` + `max-w-[min(22rem,calc(100vw_-_2rem))]` + `px-3 py-2` + `text-sm` + `items-center` + `gap-2` + `rounded-md` + `border-frame border-border` + `bg-background text-foreground` + `shadow-hint` + `pointer-events-auto`；`cursor-pointer`（点击暂停倒计时，骨架发 `data-tapped`）。
   - 配色：**卡面常规配色**，不铺语义底；`surface` 槽只答 `bg-background`。
   - 一句话口径：只渲染 `content` 一行 `truncate`，卡高约 36px；不设标题、不折行、不展开。
   - 悬停不换色；无倒计时条；`duration: Infinity`（promise pending）无自动关闭。
   - 关闭钮：默认 `opacity-0`，hover 卡（`group-hover/toast`）、展开（`group-data-[tapped]/toast`）或自身 `focus-visible` 时 `opacity-100`，贴右上角（`top-1.5 end-1.5`），文字色继承卡、无 hover 换色。
   - 计时暂停：视口 hover（骨架 `data-expanded`）或卡被点击（`data-tapped`）任一即暂停。
4. 图标：`shrink-0` + `cursor-pointer`；语义色只在这一层——缺省 `text-info-independent`，`data-type=success / error / warning` 切 `text-success-independent` / `text-destructive-independent` / `text-warning-independent`（`-independent` 档专供普通底上的语义字形）。
5. 内容：单行 `min-w-0 truncate`，文字色继承卡；卡内有动作按钮时右侧让位（`group-has-[button]/toast:pr-5`）。
6. 关闭钮：`p-1` 小钮 + `rounded-sm`，`text-foreground`、无 hover 换色；`::after` 外扩 44 命中。
7. 装配：`Toaster` 皮肤把 `skinClassNames` 整包递给命令入口（`root` 布局 / 边框 / 阴影 / 常规配色，`surface` 常规底，`icon` 语义色）；`visibleToasts` 缺省 3 归骨架；退场与 FLIP 时长随 `--duration-lg`，入场无动画。
8. 队列可见数与堆叠层级由骨架自答；不采纳走马灯 / 弹幕形态。
9. 专属令牌：无。