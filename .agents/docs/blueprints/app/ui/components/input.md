# Input 骨架（app/ui/components/input.tsx）

做什么：单行文本输入外壳，leading / trailing 装饰槽包住原生 input；标签唯一形态为字段壳内浮动标签。

## 组合

- [field](./field.md) — 使用其 `FieldShell`、`useFieldIds`、`FieldClassNames`

## 步骤

### 行为 / 状态

- 导出 `Input` 与基础件 `InputLeading`（span）/ `InputRoot`（input）/ `InputTrailing`（span，自带 `data-field-trailing`），基础件仅透传 props 与 `className`。
- 结构：根是 `FieldShell`（内含 headless `Field`）——`leading` → `Field.prefix`、`children` = `InputRoot`、`trailing` → `Field.suffix`；`label` 由壳拼成 `<label htmlFor>` 送进 `Field.label`；皮肤入口把根类串经 `mergeSlots` 合并进 `Field.className`（槽键 `classNames.field`），`style` 落 Field 根；input 只消费 `classNames.root` / `styles.root`；`filled` / `disabled` / `invalid` 传入 Field 驱动 `data-float` 与状态属性。
- `leading` / `trailing` 经 Field prefix / suffix 槽渲染（空值不渲染），继承 `classNames.leading|trailing`、`styles.leading|trailing`。
- `type` 限定 `text | email | url | tel | search`（不含 password：密码用 Password，验证码用 InputOtp）；`InputRoot` 未传 `id` 时用 `useId` 补齐；`Input` 按 `type` 缺省 `autoComplete`（email → `email`、tel → `tel`、url → `url`、search → `search`，text 不设），外部优先。
- `invalid` 输出 input `aria-invalid` 与根 div `data-invalid`；`data-border` prop 落根 div `data-border`。
- 字段 props：`label` / `description` / `required` 归控件；`invalid` / `error` 由 `FormField` 经 `{...field}` 注入（普通 props，不 import 表单）；`id` 由 `useFieldIds` 算——label `htmlFor`、input `id`、`aria-describedby`（error → alertId，description → hintId）同一根；三者全不传即纯输入框 DOM。
- 空态文案只用 `label`：字段模式（`label` 有内容）渲染期不写 `placeholder`；裸用（无 label，如 Command 搜索框）原样透传原生 `placeholder`。
- 浮动标签唯一形态：壳拼出的 `<label>` 作为 `Field.label` 浮层（在 input 之前的 DOM 位），`data-float` 由 Field 统一判定——有 `leading` 前缀 / 聚焦 / 有内容任一成立即 `up`；皮肤不用 `:placeholder-shown` / `:focus` 另算，也不用空格占位。
- 无内部状态：其余 props（含 `data-*`）与 `ref` 透传 input。
- 未上皮肤告警：渲染时调 `warnUnstyled("Input", 合并后的字段壳类串)`——开发期裸用骨架（`classNames.field` 与 `className` 均为空）按名去重 `console.warn` 一次；皮肤层恒传 `classNames.field`，静默。
- 槽位：`classNames: field / leading / trailing / root`（`field` 是字段框外壳，`root` 是内部原生 input）；`styles: leading / trailing / root`；全为 string。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：disabled 透传原生 input；皮肤完整替换 field / fieldInput 正常类串后用 `mergeSlots` 合并覆盖，保留布局与边框并显式禁用色与 `cursor-not-allowed`。
- 禁用不获得焦点：点击字段壳不转发焦点，原生 disabled 输入框不能通过点击、标签、键盘或程序调用获得焦点。