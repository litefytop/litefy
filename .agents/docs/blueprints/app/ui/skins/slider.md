# Slider 皮肤（app/ui/skins/slider.tsx）

做什么：Slider 皮肤——单皮肤双变体，`data-variant` 切换：`default` 细轨 + 球形拇指、一行结构（标签 / 轨道 / 值同轴流内排布）；`cell` 整行 / 整列即轨道 + 透明拇指带 `::after` 细竖条指示、`primary` 弱色调填充、标签与值裸排挂轨道内部两端。文本仅横向承载：纵向两变体均无标签，value 独占读数（default 悬于列上方、cell 顶部居中横排）。两变体共享骨架行为；增量气泡槽位两变体均不启用。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`、`SlotState`
- [slider](../components/slider.md) — 使用其 `Slider`、`SliderProps`

## 步骤

- 面拆分：`sliderFaces` 以变体为键，每面自带 `root(vertical)`、`slots({ vertical, hideIndicator })` 与行为参数 `labelPlacement`（default `outside` / cell `inside`）；加第三套外观只加一个面。
- 定向：皮肤不设方向默认——`orientation` 未传原样透传，由骨架默认横向；纵向显式传 `orientation="vertical"`；方向类由 wrapper 读 `orientation` 解析两套类串，不发方向标记；不做视口宽度或指针类型自适应。
- 值默认显示，`hideValue` 显式隐藏——两变体一致。
- 禁用：根与滑块按 `disabled` 选独立禁用类串，禁用色 + `cursor-not-allowed`，两变体共享；动作由原生 disabled 阻断，不用 inert。

### 硬约束（禁止删除）

1. cell 变体拇指本体恒纯透明——无底色、无描边、无阴影、无增量气泡、无 `focus-visible` 焦点环，任何状态下不得有一点颜色；唯一可见形态是 `::after` 细竖条位置指示（横向 3px 宽竖条、纵向 3px 高横条，`rounded-pill` + `primary` 色，锚在拇指中心即填充末端），禁用态换 `disabled-fg` 色。仅适用 cell 变体。
2. 方向恒定——不得按视口宽度或指针类型改写方向：未传 `orientation` 恒横向，纵向只能显式传 `orientation="vertical"`；不得引入触控或断点自适应默认。

### default 变体

1. 根：横向 `w-full max-w-80 flex items-center gap-3`（整行上限 20rem，与字段控件同上限；宽容器随容器收缩居中，需要更宽由消费方覆盖根 `max-w`），纵向 `flex flex-col-reverse items-center gap-3`（值上轨下；纵向无标签）；根恒挂 `min-w-0 max-w-full`，不设固定最小宽。
2. 轨道：横向 `h-1` 轨厚 + `w-80` 首选长度 + `grow` + `min-w-0`（横向封顶由根承担）；纵向 `w-1` 轨厚 + `h-64` + `shrink-0`；`rounded-pill` + `bg-track` + `shadow-track` 上缘内阴影（见 `schemes/elevation.md`「轨道车道」）、无描边；`touch-none select-none`。禁用整条换 `bg-disabled`、不叠 `shadow-track`。
3. 填充：`rounded-pill` + `primary`；位置与尺寸由骨架内联。
4. 拇指：`size-[1.5rem]` 圆球 + `border-frame border-border` + `bg-background` + `shadow-base`，`cursor-grab` / 按下 `cursor-grabbing`，禁用独立类串 + `cursor-not-allowed`；hover 不升阴影，active 换 `accent` 背景色；`motion-frame`；命中区走 `thumb-hit` utility（`::after` 外扩回 44×44，`inset: calc(50% - var(--height-control)/2)`）；`focus-visible:focus-ring`。
5. 标签：仅横向渲染，位于轨道始端（`shrink-0 whitespace-nowrap`），文字 `foreground`；纵向骨架不渲染 label（命名走 `aria-label`）；不传无占位。
6. 值：横向轨道末端（`shrink-0 whitespace-nowrap`）、纵向悬于轨道上方；`text-xs` + `tabular-nums` + `foreground`；`aria-hidden`、`pointer-events-none`；`hideValue` 时不渲染。
7. 值气泡：不启用，`hidden` 恒隐（骨架仍渲染空槽）。

### cell 变体

- 形态：厚轨道 + 透明拇指（`::after` 细竖条）；标签与值裸排绝对定位在轨道内部，横向分列两端；纵向无标签，value 顶部居中横排；填充 `primary` 弱色调，文字叠在轨道面与弱填充上，`*-foreground` 配对令牌保证对比度，不垫底景。
1. 根：横向 `w-full min-w-0 max-w-80`，纵向 `w-fit min-w-0 max-w-full`；根不再制造 gap。
2. 轨道：横向 `h-control w-full min-w-0` 厚轨、纵向 `w-control h-64 shrink-0` 厚列；`rounded-sm` + `border-frame border-border` + `bg-track typo-secondary` + `shadow-frame` + `overflow-hidden`；不另叠 `shadow-track`；`touch-none select-none`；焦点由 `focus-within:focus-ring` 在轨道壳上显示。
3. 填充：`primary` 弱色调 `bg-primary/15`，方形端头不设圆角；位置与尺寸由骨架内联；禁用 `bg-disabled`。
4. 拇指：本体纯透明（硬约束 1）——`outline-none` 压掉浏览器默认聚焦描边；唯一可见形态 `::after` 细竖条：横向 `after:h-5 after:w-[3px]`、纵向 `after:h-[3px] after:w-5`，`after:rounded-pill` + `after:bg-primary`，禁用 `after:bg-disabled-fg`，`after:content-['']` 锚定拇指中心；横向盒 `h-control × w-6`、纵向盒 `w-control × h-6`；`cursor-grab` / 按下 `cursor-grabbing`。
5. `hideIndicator` 布尔开关：细竖条默认恒显；隐藏时皮肤在 thumb 正常与禁用两串都拼 `after:hidden`，仅 `cell` 变体生效；prop 由皮肤解构消费、不透传骨架（与 `data-variant` 同车道）。
6. 标签：仅横向，轨道内绝对定位 `start-0`；`px-3 py-1 text-xs typo-secondary` 裸排，禁用 `text-disabled-fg`；保留 label 点击聚焦；纵向不渲染 label 节点。
7. 值：轨道内绝对定位——横向 `end-0`，纵向 `top-0 inset-x-0 text-center` 横排；`px-3 py-1 text-xs tabular-nums typo-secondary` 裸排，禁用 `text-disabled-fg`；`aria-hidden`、`pointer-events-none`。
8. 增量气泡：不启用，`hidden` 恒隐。

专属令牌：无。