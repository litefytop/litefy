# Select 皮肤（app/ui/skins/select.tsx）

1. 触发件：`h-control` 命中、`w-full min-w-0` 缺省宽度（父容器提供宽度），`rounded-md` + `border-frame` 描边 + `bg-background` background 背景色配 `text-foreground` 文字色（控件静置面归 background，见 `ui/schemes/elevation.md`）+ `shadow-base` 浮起，`px-control-x`、`text-sm leading-5` + `font-field`；`motion-frame` 束 + `focus-visible:focus-ring` 焦点环（字段族不铺 hover 色，反馈走焦点环）；Select 不发射描边档属性，不保留无效的 `borderless / bordered` 状态类；占位态（`data-[placeholder-shown=true]`）读同档前景，不单列覆盖类。
2. 值与箭头：值截断（ellipsis + nowrap）；chevron `size-4` + `foreground`，展开转 180°（`duration-sm`）。
3. 浮动标签形态（判据 `label` 非空，`hasLabel`）：`floatSlots(disabled)` 整组替换——触发件 `floatTriggerClasses`（`relative flex h-control` 去掉 `justify-between`，标签沉底后由文档流接管布局）与禁用档 `floatTriggerDisabledClasses`；浮动标签槽 `floatTriggerLabelClasses`：`absolute start-3 top-1 z-10 origin-left max-w-[calc(100%-3rem)] truncate text-sm leading-5 text-muted-foreground` 沉在值位当占位，`translate-y-2` 下沉，骨架发 `data-[float=up]`（展开或已选中）时 `translate-y-0 scale-75` 上浮缩小，`transition-[translate,scale] duration-sm ease-frame`；禁用档叠 `text-disabled-foreground`；值槽 `floatValueClasses`（`min-w-0 flex-1 translate-y-1.5 truncate`）随骨架 `data-empty` 隐藏（空档时值文案 `opacity-0` 让位给沉底标签）。无 label 时走 `defaultSlots`，placeholder 照常显示。
4. 面板：宽度锁触发器（`data-float-match-width`）+ `max-h-64` 滚动浮层——`rounded-md` + `border-frame` + `accent` + `shadow-elevated`，内边距自带圆角补偿 `p-[var(--radius-md)]`（与面板圆角档等值，圆角答 0 的方案归零贴边，选项自带 `px-3` 内边距；律见 `ui/schemes.md`「浮层与面板」第 1 条）。
5. 组标签：`h-control` 固定 44px（与选项行等高，flex 居中）+ `control-text` 整档捆绑 + `foreground`，`px-3`。
6. 选项行：`h-control` 固定 44px（flex 居中）+ `px-3` + `text-sm`；hover 与 `data-[highlighted=true]` 共用 `listBoxOptionHoverClasses` 同吃 `accent` 背景档（并写它的配对前景 `accent-foreground`）；选中（`data-[selected=true]`）只加最重字重不加色；禁用（`data-[disabled=true]`）选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，不挂 hover 类；动作由骨架 JavaScript 守卫阻断。
7. 空态：`foreground` 小字。
8. 组合导出：`selectClasses`（`defaultSlots` 全槽 + `triggerLabel` 浮动标签槽）供需要同观感触发件 / 面板 / 选项的宿主直递复用。
9. 专属令牌：无。
