# Segment 皮肤（app/ui/skins/segment.tsx）

做什么：Segment 皮肤——原子件脸（Segment，类常量经 `segmentVariants` 导出供组合皮肤组装）：文字钮形态——`min-h-control min-w-0` + px 走 `px-control-x`（基础档 + 圆角补偿机制令牌，与按钮 regular 帧同律同值，用户定 2026-12-10：segment 要保持一定的 px——手写 px 字面量跨方案不同步、与同页按钮内距错位） + `gap-x-2` + `control-text`（整档捆绑同 button 帧，用户定 2026-11-24） + `text-foreground` + `cursor-pointer select-none` + `rounded-sm`；选中（`aria-[checked=true]`）换 primary 强色实底 + primary-fg 前景色（solid 方案 = `primary` 深色档实底配 `primary-fg` 前景，用户定 2026-12-05，分工见 schemes/base.md 职责 4）；无 hover（2026-11-20 用户裁定）；与 `buttonVariants.text` 同形但无 hover，故不引用 button 变体；禁用选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，不挂 hover / active。

## 组合

- [button](./button.md) — 使用其 `buttonLayoutClasses`
- [cn](../utils/cn.md) — 使用其 `cn`
- [segment](../components/segment.md) — 使用其 `SegmentGroup`、`SegmentGroupProps`

## 步骤

1. 原子件脸（Segment，类常量经 `segmentVariants` 导出供组合皮肤组装）：文字钮形态——`min-h-control min-w-0` + px 走 `px-control-x`（基础档 + 圆角补偿机制令牌，与按钮 regular 帧同律同值，用户定 2026-12-10：segment 要保持一定的 px——手写 px 字面量跨方案不同步、与同页按钮内距错位） + `gap-x-2` + `control-text`（整档捆绑同 button 帧，用户定 2026-11-24） + `text-foreground` + `cursor-pointer select-none` + `rounded-sm`；选中（`aria-[checked=true]`）换 primary 强色实底 + primary-fg 前景色（solid 方案 = `primary` 深色档实底配 `primary-fg` 前景，用户定 2026-12-05，分工见 schemes/base.md 职责 4）；无 hover（2026-11-20 用户裁定）；与 `buttonVariants.text` 同形但无 hover，故不引用 button 变体；禁用选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，不挂 hover / active。
2. 专属令牌：无。

## SegmentGroup 皮肤（同文件，用户定 2026-12-15：一个文件一个文档）

3. 变体 prop `variant?: "borderless" | "bordered"`，缺省 `bordered`；变体属皮肤层，骨架不变。
4. bordered（描边壳 + 选中主题色块，外观与动效面板 ChoiceGroup 同款）：壳为等宽网格（`grid w-fit grid-flow-col auto-cols-fr`，列宽取最宽条目，子项 `min-w-0`）+ 组距 `gap-1`（选中块各自成块，不拼接）+ `rounded-md` 收角 + `border-hair border-border` 描边 + `p-1` 框距；壳透明不铺底色；条目复用按钮文字变体形态（`buttonVariants.text` + `min-w-0 rounded-sm`；高度恒 `h-control` 由按钮帧自带，不叠 `min-h-control`，用户定 2026-11-24；横向内距改挂 `px-control-x` 与 regular 帧同律同值，用户定 2026-12-10），选中项经 `aria-checked` 变体转 primary 对（`border-control` + `border-border` + `bg-primary` + `text-primary-fg` + `shadow-frame`；solid 方案，用户定 2026-12-05）；未选中项的悬停下划线经 `not-aria-checked:` 门控，选中项不响应 hover（2026-12-07 用户裁定）；无滑动指示块。
5. borderless（无边框）：无壳无边框——条目走等宽网格（`grid w-fit min-w-control grid-flow-col auto-cols-fr`，列宽取最宽条目），条目组装 Segment 原子脸（`segmentVariants`）；选中 = primary 强色实底 + primary-fg 前景色（无加粗、无下划线，选中标记即色块；solid 方案，用户定 2026-12-05）；无 hover（2026-11-20 用户裁定）。
6. 动效：无指示块即无位移动画；选中态切换为颜色 / 阴影瞬时对调，过渡走 `motion-frame`（bordered 经按钮变体自带，borderless 条目显式挂）。
7. 条目按 `disabled` 选择独立禁用类串，替换正常颜色与 hover / active 类并挂 `cursor-not-allowed`；bordered 使用 `buttonVariants.disabled`，保留按钮几何与禁用阴影。
