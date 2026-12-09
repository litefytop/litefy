# NumberField 骨架（app/ui/components/number-field.tsx）

- 职责：唯一数值输入组件——`variant="inline"` 即行内步进器（− 值 +），缺省为字段版数字输入框（浮动标签 + `prefix` / `suffix` 插件槽）；字段能力内建。字段模式的空态文案只由 `label` 承担（用户定 2026-12-09：字段与 placeholder 冲突，统一不要 placeholder）。

## 行为 / 状态

- 导出 `NumberField`、基础件 `NumberStepper`（button）/ `NumberRoot`（input）、千分位函数 `groupThousands`、内核 `useNumberCore`（仅本文件消费）；类型 `NumberFieldProps`；`NumberStepperProps` / `NumberRootProps` 同文件
- 内核值形态：内部存原始字符串；`value` 受控 / `defaultValue` 非受控（默认 ""）；`positiveInteger` 默认 false，`min` 缺省 0、`max` 缺省 999、`step` 缺省 1
- 输入校验：剥掉千分位逗号后，正整数只放行 `^\d*$`，否则放行 `^-?[0-9]*\.?[0-9]*$`；不合法击键直接丢弃且不发事件
- `onValueChange` 载荷：`positiveInteger` 输出 number，否则输出 string；空串统一为 undefined
- 失焦归一：trim → parseFloat，非数字清空；正整数向下取整且下限 0；再 clamp 到 min/max；仅值变化时补发一次
- 步进 `stepDelta(±step)`（`ArrowUp` / `ArrowDown`、按钮与聚焦后的滚轮共用）：空值或非数字按 0 起算，正整数取整，小数按 `step` 的小数位数缩放后回除，结果 clamp
- 滚轮步进：`onFocus` 时捕获输入节点，聚焦期间挂原生 `wheel` 监听（`passive: false`），`deltaY < 0` 加、`> 0` 减、0 忽略，命中即 `preventDefault` 阻断页面滚动；`readOnly` 不响应（`disabled` 无法聚焦，自然豁免）
- 输入属性：`type=text`、`role=spinbutton`、`inputMode` 随 `positiveInteger` 取 numeric / decimal、`aria-valuemin|max`（仅有限值时有）与 `aria-valuenow`
- `thousands` 只在未聚焦时按千分位显示，聚焦显示原串
- `canDecrement` / `canIncrement` 由当前值（空按 0）与 min/max 比较，`disabled` 时均为 false

## 结构 / 槽位

- 形态由 `variant?: "inline"` 单轴选定，互斥不推断：
  - 裸用（`label` / `description` / `validate` 全未传、无 `variant`）→ 纯数字输入框：字段车道壳、无标签，`prefix` / `suffix` 插件槽可用（同裸 Input 的模式）
  - `variant="inline"` → 行内步进器：两侧恒渲染步进钮的三格壳，无标签、无插件槽（`prefix` / `suffix` 不消费）、不进 Field 机制——list 行内 / cell 场景专用；`variant` 搭配 `label` / `description` / `validate` 时一律忽略——inline 形态无标签位
  - `label`（缺省 variant）→ 字段版数字输入框：FormField 机制 + headless `Field` 字段框 + 插件槽；`info.label` 作 `Field.label` 浮层，`prefix` 作 `Field.prefix`、`suffix` 作 `Field.suffix`、input 为输入区；`filled` / `disabled` / `invalid` 传入 Field 驱动 `data-float`——有前缀 / 聚焦 / 有内容即浮进上边线豁口，否则落回值线充当空态文案（用户定 2026-12-09）
- 空态文案只用 `label`（用户定 2026-12-09）：字段模式下渲染期不写 `placeholder`，裸用与 inline 形态仍透传原生 `placeholder`
- 插件槽：`prefix` / `suffix`（ReactNode）仅缺省形态消费——传内容渲染插件槽（`InputLeading` / `InputTrailing` 包裹，内容直渲，字符串整形归皮肤附件槽类），未传 / null / 空串 / false 一类空值 → 该侧不渲染任何件
- 步进钮（inline 形态）按各自边界禁用：减钮 `disabled || !canDecrement`、加钮 `disabled || !canIncrement`，边界值分别停在 min/max，按钮点击另有 JS 守卫；`disabled` 同时表示两个钮都禁用；两个步进钮按各自边界禁用态选完整类串（禁用色与 `cursor-not-allowed`，移除正常 hover/active 类）
- 步进钮本体（`NumberStepper`）：`type=button`、`tabIndex=-1`、`aria-label` 缺省 `Increase` / `Decrease`（`incrementLabel` / `decrementLabel` 可覆盖），图标 `Plus` / `Minus` aria-hidden
- 顺序：inline 形态仍为独立三格壳（左步进钮 → input → 右步进钮，不进 FormField、不装配 Field）；缺省形态装配 headless `Field`（`className` / `style` / `data-invalid` / `data-border` 落 Field 根）：label 浮层 → 左插件槽（prefix）→ input（`NumberRoot`）→ 右插件槽（suffix）。旧的 fieldset 缺口件（`classNames.notch` / `notchLegend`）随定位式重构删除
- 提示壳恒渲染（不随形态取舍——键盘与滚轮步进全形态可用）：内层两枚原生 `<kbd>` 元素（`↑` `↓`，`hintKey` 槽接皮肤键帽类），壳 `id` 拼入 `aria-describedby`，显隐随输入 `peer-focus-visible`
- 字段 props：`label` / `description` / `validate` / `validateTrigger` / `fieldClassNames` 任一传入（且无 `variant`）即组装内部 Field 机制（render-prop，input 上接线 `id` / `name` / `aria-describedby` / `aria-invalid` / `data-invalid`）；全未传保持裸输入 DOM
- `invalid` 输出组 `data-invalid` 与 input `aria-invalid`
- 外壳零内联几何——宽度全由皮肤静态档承担，值区宽度不随 min / max / step / thousands 运行期计算，开发者改大 max 自行经 `classNames.root` 加宽值区
- 槽位：`classNames: leading / trailing / root / stepper / stepperIcon / hint / hintKey`；`styles: leading / trailing / root / stepper / hint / hintKey`
- `classNames.root/stepper/hint` 为 `SlotClassName`（string 或 `(state: SlotState) => string | undefined`），经 `resolveSlotClassName` 按 `{ disabled }` 解析，`stepper` 态含该钮边界禁用；`leading` / `trailing` / `stepperIcon` / `hintKey` 为 string
- 禁用遵循 `ui/schemes.md`「皮肤行为契约」第 1 条：输入原生禁用，编辑、方向键、滚轮与值变更由内核 JS 阻断
