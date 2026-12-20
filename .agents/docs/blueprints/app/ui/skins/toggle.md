# Toggle 皮肤（app/ui/skins/toggle.tsx）

做什么：Toggle 皮肤——`min-h-control min-w-0` + px 基础档 + `gap-x-2` + `text-sm` + `font-label tracking-label case-label` + `text-foreground` + `cursor-pointer select-none` + `rounded-sm`；按下（`aria-[pressed=true]`）换 `primary` 实底 + `primary-fg` 前景（solid 方案；无加粗、无下划线）；无 hover；选中态切换为颜色瞬时对调，过渡走 `motion-frame`；禁用选独立禁用类串，禁用色 + `cursor-not-allowed`，不挂 hover / active。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`
- [toggle](../components/toggle.md) — 使用其 `Toggle`、`ToggleGroup`、`ToggleProps`、`ToggleGroupProps`

## 步骤

1. 按下按钮（Toggle）：文字钮形态——`min-h-control min-w-0` + px 基础档 + `gap-x-2` + `text-sm` + `font-label tracking-label case-label` + `text-foreground` + `cursor-pointer select-none` + `rounded-sm`；按下换 `primary` 实底 + `primary-fg`；无 hover；`motion-frame`；禁用独立类串。
2. 用法分工：互不绑定的独立开关逐个使用 Toggle；一组相关选项用 ToggleGroup（同文件）。
3. 专属令牌：无。

## ToggleGroup 皮肤（同文件）

4. 两种形态由 `variant` 定，缺省 `capsule`；条目外观两形态同源（同一组状态串），差异只在外壳与条目布局：
   1. `capsule`——描边分段条：外壳 owns 边框与圆角，`grid w-fit grid-flow-col auto-cols-fr` + `rounded-md` + `border-hair border-border` + `overflow-hidden` + `bg-background` 配 `text-foreground`；等宽列在 `w-fit` 上解析为最宽标签宽；条目 `flex`、透明底、随列等宽、`rounded-none`、px 基础档、去外框与静止阴影；相邻条目 `not-first:border-l-hair` 分隔。
   2. `borderless`——无壳无边框的行流：外壳 `flex w-fit max-w-full flex-wrap items-center` + `gap-2`，不设边框、圆角、背景与 `overflow-hidden`，不等分列、不吃 `w-full`；条目按内容取宽（`min-w-control`）、各自 `rounded-sm`，无分隔线。
5. 两形态共用条目状态：透明底配 `text-foreground`；hover 吃 `accent` 悬停态并写 `accent-fg`，门控在 `not-aria-pressed:` 上——选中项不响应 hover；按下换 `primary` 实底 + `primary-fg`；`active:crush`；`motion-frame`。
6. 条目按 `disabled || option.disabled` 选独立禁用类串：`bg-disabled` 配 `text-disabled-fg` + `cursor-not-allowed`，不挂 hover / active；布局串随形态。
7. 宽度车道：两形态都随内容取宽、不铺满宿主；条目不再逐个设宽上限。
8. 条目首选图标钮：`label` 只放图标、经 `attrs` 传 `aria-label`，`min-w-control` + `min-h-control` 成方形命中区；文字标签归 Radio / Checkbox / Segment。