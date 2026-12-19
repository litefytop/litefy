# Toaster 皮肤（app/ui/skins/toast.tsx）

做什么：Toaster 皮肤——顶部居中视口、折叠堆叠、单行轻条卡、阅读态全文与倒计时进度条。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [toast](../components/toast.md) — 使用其 `Toaster`、`ToastItemProps`

## 步骤

1. 视口：顶部居中——`fixed top-8 left-1/2 -translate-x-1/2 z-100` + `w-full max-w-112 px-4` + `flex-col gap-2 items-center pointer-events-none` + 背景透明。原生 popover 的 UA 样式必须**四边显式中和**：`m-0` + `right-auto bottom-auto` + `bg-transparent` + `border-0` + `overflow-visible`。
2. 折叠堆叠（`data-stacked` + `data-depth`，骨架自答）：
   - 旧卡 `absolute top-0 left-0 right-0 mx-auto` + `origin-top` + `pointer-events-none` + `z-0`；最前一条（DOM 首位、`relative z-10`）压在上。
   - 探出量按层级：`depth=1` 上移 6px（`-translate-y-1.5`）+ `scale-[0.97]`，`depth=2` 上移 12px + `scale-[0.94]`。
   - `translate` / `scale` 走 `transition-[translate,scale] duration-md`；悬停展开时旧卡归位纵列；固定卡不参与堆叠（骨架不下发 `data-stacked` / `data-depth`），按常规流停在堆叠行之下。
   - 视口 `top-8` 给二级探出留余量。
3. 卡（提示卡）：单行轻条——`w-fit min-w-0` + `max-w-[min(22rem,calc(100vw_-_2rem))]` + `px-3 py-2` + `text-sm` + `items-center` + `gap-2` + `rounded-md` + `border-frame border-border` + `bg-background text-foreground` + `shadow-hint` + `pointer-events-auto` + `focus-visible:focus-ring`（根可聚焦，键盘固定）；`cursor-pointer`（点击固定 / 取消固定，骨架发 `data-tapped`）。
   - 配色：**卡面常规配色**，不铺语义底；`surface` 槽只答 `bg-background`。
   - 全文两态：静置只渲染 `content` 一行 `truncate`，卡高约 36px；阅读态（根 `data-expanded="true"` 视口展开，或根 `data-tapped` 固定）取消截断，`whitespace-normal wrap-anywhere` 换行显示完整内容，卡宽上限不变、卡高随行数增长。不设标题、不复述省略号之外的截断文案。
   - 倒计时条：`progress` 槽 `pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary`；无轨道；仅有限时长有节点（骨架自答），`rounded-md` + 根 `overflow-hidden` 收住底角；减动效时骨架不驱动动画，条为静态全长。
   - 悬停不换色；`duration: Infinity`（promise pending）无自动关闭也无进度条。
   - 关闭钮：默认 `opacity-0`，hover 卡（`group-hover/toast`）、固定（`group-data-[tapped]/toast`）或自身 `focus-visible` 时 `opacity-100`，贴右上角（`top-1.5 end-1.5`），文字色继承卡、无 hover 换色。
   - 计时暂停：视口 hover / focus（骨架 `data-expanded`）或卡被固定（`data-tapped`）任一即暂停；hover 是临时预览，移走收起续算，固定是显式钉住。
4. 图标：`shrink-0` + `cursor-pointer`；语义色只在这一层——缺省 `text-info-independent`，`data-type=success / error / warning` 切 `text-success-independent` / `text-destructive-independent` / `text-warning-independent`（`-independent` 档专供普通底上的语义字形）。
5. 内容：静置单行 `min-w-0 cursor-pointer truncate`，阅读态换行全文，文字色继承卡；卡内有动作按钮时右侧让位（`group-has-[button]/toast:pr-5`）。
6. 关闭钮：`p-1` 小钮 + `rounded-sm`，`text-foreground`、无 hover 换色；`::after` 外扩 44 命中。
7. 装配：`Toaster` 皮肤把 `skinClassNames`（含 `progress`）整包递给命令入口（`root` 布局 / 边框 / 阴影 / 常规配色 / 焦点环，`surface` 常规底，`progress` 进度条，`icon` 语义色）；`visibleToasts` 缺省 3 归骨架；退场与 FLIP 时长随 `--duration-lg`，入场无动画。
8. 队列可见数与堆叠层级由骨架自答；不采纳走马灯 / 弹幕形态。
9. 专属令牌：无。