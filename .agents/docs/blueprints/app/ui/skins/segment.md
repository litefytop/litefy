# Segment 皮肤（app/ui/skins/segment.tsx）

做什么：Segment 皮肤——原子件脸（Segment，类常量经 `segmentVariants` 导出供组合皮肤组装）：文字钮形态——`h-control min-w-0` + `px-control-x` + `gap-x-2` + `text-label leading-label font-label tracking-label case-label` + `pure-icon`（纯图标项落 `data-pure-icon="true"` 时 `padding: 0`、`aspect-ratio: 1/1` 收成正方格） + `text-foreground` + `cursor-pointer select-none` + `rounded-sm`；选中（`aria-[checked=true]`）换 `primary` 实底 + `primary-fg` 前景（solid 方案）；无 hover；与 `buttonVariants.text` 同形但无 hover，故不引用 button 变体；禁用选独立禁用类串，禁用色 + `cursor-not-allowed`，不挂 hover / active。

## 组合

- [button](./button.md) — 使用其 `buttonLayoutClasses`
- [cn](../utils/cn.md) — 使用其 `cn`
- [segment](../components/segment.md) — 使用其 `SegmentGroup`、`SegmentGroupProps`

## 步骤

1. 原子件脸（Segment）：同「做什么」所列；`segmentVariants` 导出类常量。
2. 专属令牌：无。

## SegmentGroup 皮肤（同文件）

3. 变体 prop `variant?: "borderless" | "bordered"`，缺省 `bordered`；变体属皮肤层，骨架不变。
4. bordered（描边壳 + 选中主题色块）：壳为等宽网格（`grid w-fit grid-flow-col auto-cols-fr`，子项 `min-w-0`）+ `gap-1` + `rounded-md` + `border-hair border-border` + `p-1`；壳透明；条目复用按钮文字变体形态（`buttonVariants.text` + `min-w-0 rounded-sm`；高度恒 `h-control` 由按钮帧自带，不叠 `min-h-control`；横向内距挂 `px-control-x`），选中项经 `aria-checked` 变体转 primary 对（`border-control` + `border-border` + `bg-primary` + `text-primary-fg` + `shadow-frame`）；未选中项的悬停下划线经 `not-aria-checked:` 门控；无滑动指示块。
5. borderless（无边框）：无壳无边框——条目走等宽网格（`grid w-fit min-w-control grid-flow-col auto-cols-fr`），条目组装 `segmentVariants`；选中 = `primary` 实底 + `primary-fg`；无 hover。
6. 动效：无指示块即无位移动画；选中态切换为颜色 / 阴影瞬时对调，过渡走 `motion-frame`（bordered 经按钮变体自带，borderless 显式挂）。
7. 条目按 `disabled` 选独立禁用类串，替换正常颜色与 hover / active 并挂 `cursor-not-allowed`；bordered 使用 `buttonVariants.disabled`，保留按钮几何与禁用阴影。