# Input 骨架（app/ui/components/input.tsx）

做什么：单行文本输入外壳，leading / trailing 装饰槽包住原生 input；标签唯一形态为字段壳内浮动标签。

## 组合

- [field](./field.md) — 使用其 `FieldShell`、`useFieldIds`、`FieldClassNames`

## 步骤

### 行为 / 状态

- 导出 `Input` 与基础件 `InputLeading`（span）/ `InputRoot`（input）/ `InputTrailing`（span，自带 `data-field-trailing` 组内端角判定标记），基础件仅透传 props 与 `className`
- 结构（用户定 2026-12-09 字段框 Field，2026-12-15 换壳）：根是 `FieldShell`（内含 headless `Field`）——`leading` → `Field.prefix`、`children` = `InputRoot`、`trailing` → `Field.suffix`；`label` 由壳自己拼成 `<label htmlFor>` 节点送进 `Field.label`。皮肤入口把根类串经 `mergeSlots` 合并进 `Field.className`（槽键 `classNames.field`），`style` 落 Field 根；input 只消费 `classNames.root` / `styles.root`。`filled` / `disabled` / `invalid` 传入 Field 驱动 `data-float` 与状态属性
- `leading` / `trailing` 经 Field 的 prefix/suffix 槽渲染（空值不渲染），继承 `classNames.leading|trailing`、`styles.leading|trailing`
- `type` 限定 `text | email | url | tel | search`（白名单刻意不含 password：密码输入用 Password 组件（带显隐开关），一次性验证码用 InputOtp，文档 type 行同步标注这条分野）；`InputRoot` 未传 `id` 时用 `useId` 补齐；`Input` 按 `type` 缺省 `autoComplete`（email→`email`、tel→`tel`、url→`url`、search→`search`，text 不设），外部 `autoComplete` 优先
- `invalid` 输出 input 的 `aria-invalid` 与根 div 的 `data-invalid`；`data-border` prop 落到根 div 的 `data-border`
- 字段 props：`label` / `description` / `required` 是控件自己的；`invalid` / `error` 是校验结果，由调用方的 `FormField` 经 `{...field}` 注入（普通 props，控件不 import 表单）。`id` 由 `useFieldIds` 算，label 的 `htmlFor`、input 的 `id`、`aria-describedby`（有 error 指 alertId、有 description 指 hintId）同一根；三者全不传即纯输入框 DOM（空态文案随 `label` 一起消失）
- 空态文案只用 `label`（用户定 2026-12-09：字段与 placeholder 冲突，统一不要 placeholder）：字段模式（`label` 有内容）下渲染期不写 `placeholder`，空态文本唯一来源是沉底标签——未浮起时标签落在值线上，浮起后值区无第二份提示；裸用（无 label，如 Command 搜索框）仍原样透传原生 `placeholder`
- 浮动标签唯一形态（用户定 2026-12-09）：壳拼出的 `<label>` 作为 `Field.label` 渲染成浮层（在 input 之前的 DOM 位），`data-float` 由 Field 统一判定——有 `leading` 前缀 / 聚焦 / 有内容任一成立即 `up`（浮进上边线豁口），只有无前缀、未聚焦、无内容时落回值线；皮肤不再用 `:placeholder-shown` / `:focus` 兄弟选择器另算，也不再用空格占位兜底
- 无内部状态：装饰与样式相关 props 之外的全部 props（含 `data-*`）与 `ref` 透传给 input
- 槽位：`classNames: field / leading / trailing / root`（`field` 是 Field 根即字段框外壳，`root` 是内部原生 input）；`styles: leading / trailing / root`；classNames 全为 string
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：disabled 透传原生 input；皮肤完整替换 field / fieldInput 正常类串后用 `mergeSlots` 合并覆盖，保留布局与边框并显式禁用色与 `cursor-not-allowed`
- 禁用不获得焦点：点击字段壳不向 input 转发焦点，原生 disabled 输入框不能通过点击、标签、键盘或程序调用获得焦点
