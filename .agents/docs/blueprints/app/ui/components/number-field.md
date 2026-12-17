# NumberField 骨架（app/ui/components/number-field.tsx）

做什么：数字输入框——原生 `<input type="number">` 单内核：触发器（spinner）、滚轮步进与方向键全归浏览器，骨架不自绘触发器、不挂 wheel 监听与箭头拦截；装配 headless `Field` 与 FormField 字段机制，带 `prefix` / `suffix` 插件槽（行内步进器形态见 `number-stepper.md`）。

## 组合

- [cn](../utils/cn.md) — 使用其 `resolveSlotClassName`、`SlotClassName`
- [field](./field.md) — 使用其 `Field`
- [field](./field.md) — 使用其 `FieldShell`、`useFieldIds`、`FieldClassNames`
- [number-value](../utils/number-value.md) — 使用其 `normalizeNumberValue`

## 步骤

### 行为 / 状态

- 导出 `NumberField`、类型 `NumberFieldProps`、裸输入基件 `NumberRoot`（input）/ `NumberRootProps`。
- 内核值形态：内部存原始字符串；`value` 受控 / `defaultValue` 非受控（默认 ""）；`positiveInteger` 默认 false，`min` 缺省 0、`max` 缺省 999、`step` 缺省 1；`min` / `max` / `step` 直透原生属性——spinner、边界、方向键、聚焦滚轮全由浏览器实现。
- `onValueChange` 载荷：`positiveInteger` 输出 number，否则 string；空串统一 undefined。
- 输入过程不发中间事件（原生对非法中间态如 `1e` 返回空串）：合法数字即时发射，非法击键不发射；失焦读 DOM 现值，经 `normalizeNumberValue` 归一——trim → parseFloat、非数字清空、正整数向下取整且下限 0、clamp 到 min / max——仅值变化时补发一次；`positiveInteger` 只在失焦生效。
- 不消费 `thousands`；不发 `role=spinbutton` 与 `aria-value*`（原生语义自带）。

### 结构 / 槽位

- 裸用（`label` / `description` 全未传）→ 纯数字输入框：字段车道壳、无标签，渲染期不写 `placeholder`（裸用透传原生 `placeholder`）。
- 装配 `FieldShell`（含 headless `Field` 字段框 + 插件槽）：壳拼出的 `<label>` 作 `Field.label` 浮层，`prefix` → `Field.prefix`、`suffix` → `Field.suffix`、input 为输入区；`filled` / `disabled` / `invalid` 传入 Field 驱动 `data-float`——有前缀 / 聚焦 / 有内容即浮进上边线豁口，否则落回值线充当空态文案。
- 插件槽：`prefix` / `suffix`（ReactNode）直传 `Field.prefix` / `Field.suffix`，未传 / null / 空串 / false 等空值不渲染。
- 顺序：label 浮层 → prefix → input（`NumberRoot`）→ suffix。
- `aria-describedby` 拼注入的 `error` / `description` 对应 id 与外部传入值。
- `invalid` 输出组 `data-invalid` 与 input `aria-invalid`。
- 外壳零内联几何——宽度由皮肤静态档承担（字段车道 `w-full min-w-0 max-w-[20rem]`），值区宽度不随 min / max 计算；改大 max 自行经 `classNames.root` 加宽。
- 槽位：`classNames: leading / trailing / root`；`styles: leading / trailing / root`——`classNames.root` 为 `SlotClassName`（`(state: { disabled }) => string | undefined`），经 `resolveSlotClassName` 解析；`leading` / `trailing` 为 string。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：输入原生禁用，编辑与步进由浏览器阻断。