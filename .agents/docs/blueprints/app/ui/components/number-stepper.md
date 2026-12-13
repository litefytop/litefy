# NumberStepper 骨架（app/ui/components/number-stepper.tsx）

做什么：数字步进器——两侧恒渲染步进钮的三格壳（− 值 +），text 内核自绘全部步进行为（键盘、滚轮、按钮、千分位）；不进 Field 字段机制、无标签、无插件槽，list 行内 / cell 场景专用（用户定 2026-12-11 拆分：与数字输入框两形态内核不相干、消费场景不重叠，拆为独立组件——字段版原生内核见 `components/number-field.md`）。

## 组合

- [cn](../utils/cn.md) — 使用其 `resolveSlotClassName`、`SlotClassName`
- [number-value](../utils/number-value.md) — 使用其 `groupThousands`、`normalizeNumberValue`

## 步骤

### 行为 / 状态

- 内核值形态：内部存原始字符串；`value` 受控 / `defaultValue` 非受控（默认 ""）；`positiveInteger` 默认 false，`min` 缺省 0、`max` 缺省 999、`step` 缺省 1
- `onValueChange` 载荷：`positiveInteger` 输出 number，否则输出 string；空串统一为 undefined
- 输入校验：`type=text`、`role=spinbutton`、`inputMode` 随 `positiveInteger` 取 numeric / decimal；剥掉千分位逗号后，正整数只放行 `^\d*$`，否则放行 `^-?[0-9]*\.?[0-9]*$`，不合法击键直接丢弃且不发事件
- 步进 `stepDelta(±step)`：`ArrowUp` / `ArrowDown`、两侧按钮与聚焦后的滚轮共用——空值或非数字按 0 起算，正整数取整，小数按 `step` 的小数位数缩放后回除，结果 clamp 到 min/max
- 步进钮按各自边界禁用：减钮 `disabled || !canDecrement`、加钮 `disabled || !canIncrement`，边界值分别停在 min/max，按钮点击另有 JS 守卫；`disabled` 同时表示两个钮都禁用；`canDecrement` / `canIncrement` 由当前值（空按 0）与 min/max 比较，`disabled` 时均为 false
- 滚轮步进：`onFocus` 捕获输入节点、聚焦期间挂原生 `wheel` 监听（`passive: false`），`deltaY < 0` 加、`> 0` 减、命中即 `preventDefault`，`readOnly` 不响应
- 失焦归一：读内部真值，经 `normalizeNumberValue`（`utils/number-value.md`）trim → parseFloat、非数字清空、正整数向下取整且下限 0、clamp 到 min/max；仅值变化时补发一次
- `thousands`：未聚焦时整数部分按千分位分组显示（`groupThousands`，`utils/number-value.md`），聚焦显示原串；提交值始终不带分隔符

### 结构 / 槽位

- 顺序：左步进钮（`StepperButton` `direction="down"`）→ input → 右步进钮（`direction="up"`）；三格壳为独立 div（`className` / `style` / `data-invalid` / `data-border` 落壳根），不装配 Field、不进 FormField
- `StepperButton`：`type=button`、`tabIndex=-1`、`aria-label` 缺省 `Increase` / `Decrease`（`incrementLabel` / `decrementLabel` 可覆盖），图标 `Plus` / `Minus` aria-hidden；步进钮按各自边界禁用态选完整类串（禁用色与 `cursor-not-allowed`，移除正常 hover/active 类）
- `aria-valuemin` / `aria-valuemax` / `aria-valuenow` 挂 input（`min` / `max` 非有限值时省略）；`aria-describedby` 仅拼外部传入值，无本组件自有提示连线
- 外壳零内联几何——名义 3 格加框距与边框（`w-control` 基准），值区 `w-control` 与步进钮同宽、零运行期计算，超宽内容框内横向滚动；开发者改大 `max` 自行经 `classNames.root` 加宽值区
- 槽位：`classNames: root / stepper / stepperIcon`；`styles: root / stepper`——`root` / `stepper` 为 `SlotClassName`（state 含 `disabled`，`stepper` 态含该钮边界禁用），经 `resolveSlotClassName` 解析；`stepperIcon` 为 string
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：编辑、方向键、滚轮与值变更由内核 JS 阻断（`disabled`），按钮原生 `disabled` 保留
