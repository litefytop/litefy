# Textarea 骨架（app/ui/components/textarea.tsx）

做什么：多行文本输入外壳，接 FormField 机制，输出标签、描述与校验结果；标签唯一形态是字段框内浮动标签（浮起嵌进上边线豁口），空态文案同样只由标签承担。

## 组合

- [field](./field.md) — 使用其 `Field`
- [form-field](./form-field.md) — 使用其 `FormField`、`FieldClassNames`、`FieldValidateResult`

## 步骤

### 行为 / 状态

- 只导出 `Textarea`（原生 `textarea`），不设独立原子零件。
- `TextareaProps` 为 `React.ComponentProps<"textarea">` 去掉 `className` 后扩展：`value?: string`、`className?: string`、`invalid?: boolean`、`label` / `description` / `validate` / `validateTrigger` / `fieldClassNames`，以及 `data-*` 透传。
- 结构（用户定 2026-12-09 字段框 Field）：根是 headless `Field`（字段框），textarea 为输入区、`info.label` 为 `Field.label` 浮层；`filled` / `disabled` / `invalid` 传入 Field 驱动 `data-float`。无前缀，故 `data-float` = 聚焦或有内容才 `up`（浮进上边线豁口），否则标签落回值线充当空态文案——由 Field 统一判定，皮肤不另算
- 浮动标签：`label` / `description` / `validate` 任一传入即组装 `FormField`（render-prop）；三者全无时保持裸 textarea DOM。`invalid` 单独传入也在 textarea 上输出 `aria-invalid` 与 `data-invalid`。
- 空态文案只用 `label`（用户定 2026-12-09：字段与 placeholder 冲突，统一不要 placeholder）：字段模式下渲染期不写 `placeholder`，空态文本唯一来源是沉底标签；裸用（无 label）仍透传原生 `placeholder`。
- `id` 缺省由 `useId` 补齐，字段模式下 FormField 生成的 id 优先；`ref`、原生属性与 `data-*` 透传 textarea。
- `className` / `style` 落在 textarea 本身；Field 根类串由皮肤给出（字段框 + 描边，透明面，槽键 `classNames.field`），`style` 由皮肤入口透传；字段 chrome（description / error）仍由 `FormField` 承担，`fieldClassNames` 作为槽位覆盖导出给宿主（如模板把 `root` 放宽到 `max-w-none`）。
- 无内部状态；`disabled` 为原生 textarea 属性，皮肤按 `disabled` 切类串。
