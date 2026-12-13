# NumberField 骨架（app/ui/components/number-field.tsx）

做什么：数字输入框——原生 `<input type="number">` 单内核：触发器（spinner）、滚轮步进与方向键全归浏览器，骨架不自绘触发器、不挂 wheel 监听与箭头拦截；装配 headless `Field` 字段框与 FormField 字段机制，`prefix` / `suffix` 插件槽（用户定 2026-12-11 拆分：行内步进器形态拆出为独立组件 `NumberStepper`，见 `components/number-stepper.md`，本文件不再有 `variant` 双形态）。

## 组合

- [cn](../utils/cn.md) — 使用其 `resolveSlotClassName`、`SlotClassName`
- [field](./field.md) — 使用其 `Field`
- [form-field](./form-field.md) — 使用其 `FormField`、`FieldClassNames`、`FieldValidateResult`
- [number-value](../utils/number-value.md) — 使用其 `normalizeNumberValue`

## 步骤

### 行为 / 状态

- 导出 `NumberField`、类型 `NumberFieldProps`、裸输入基件 `NumberRoot`（input）/ `NumberRootProps` 同文件（完全自定义面板时与外部壳自组）
- 内核值形态：内部存原始字符串；`value` 受控 / `defaultValue` 非受控（默认 ""）；`positiveInteger` 默认 false，`min` 缺省 0、`max` 缺省 999、`step` 缺省 1；`min` / `max` / `step` 直透原生属性——spinner 增减与边界、方向键、聚焦滚轮全由浏览器实现
- `onValueChange` 载荷：`positiveInteger` 输出 number，否则输出 string；空串统一为 undefined
- 输入过程不发中间事件（原生对非法中间态如 `1e` 返回空串）：合法数字即时发射，非法击键不发射，避免把受控值打空；失焦读 DOM 现值，经 `normalizeNumberValue`（`utils/number-value.md`）归一——trim → parseFloat、非数字清空、正整数向下取整且下限 0、clamp 到 min/max——仅值变化时补发一次；`positiveInteger` 只在失焦归一生效
- 不消费 `thousands`（千分位逗号对 `type=number` 非法，千分位归 `NumberStepper`）；不发 `role=spinbutton` 与 `aria-value*`（原生语义自带）

### 结构 / 槽位

- 裸用（`label` / `description` / `validate` 全未传）→ 纯数字输入框：字段车道壳、无标签，渲染期不写 `placeholder`（裸用仍透传原生 `placeholder`）
- `label` / `description` / `validate` / `validateTrigger` / `fieldClassNames` 任一传入即组装内部 Field 机制（render-prop，input 上接线 `id` / `name` / `aria-describedby` / `aria-invalid` / `data-invalid`）：FormField 机制 + headless `Field` 字段框 + 插件槽；`info.label` 作 `Field.label` 浮层，`prefix` 作 `Field.prefix`、`suffix` 作 `Field.suffix`、input 为输入区；`filled` / `disabled` / `invalid` 传入 Field 驱动 `data-float`——有前缀 / 聚焦 / 有内容即浮进上边线豁口，否则落回值线充当空态文案（用户定 2026-12-09）
- 插件槽：`prefix` / `suffix`（ReactNode）——传内容直作 `Field.prefix` / `Field.suffix`（附件槽类整形归皮肤），未传 / null / 空串 / false 一类空值 → 该侧不渲染任何件
- 顺序：label 浮层 → 左插件槽（prefix）→ input（`NumberRoot`）→ 右插件槽（suffix）
- `aria-describedby` 仅拼外部传入值与字段机制的 `describedBy`，无本组件自有提示连线
- `invalid` 输出组 `data-invalid` 与 input `aria-invalid`
- 外壳零内联几何——宽度全由皮肤静态档承担（字段车道 `w-full min-w-0 max-w-[20rem]`），值区宽度不随 min / max 运行期计算，开发者改大 max 自行经 `classNames.root` 加宽值区
- 槽位：`classNames: leading / trailing / root`；`styles: leading / trailing / root`——`classNames.root` 为 `SlotClassName`（string 或 `(state: { disabled }) => string | undefined`），经 `resolveSlotClassName` 解析；`leading` / `trailing` 为 string
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：输入原生禁用，编辑与步进由浏览器阻断
