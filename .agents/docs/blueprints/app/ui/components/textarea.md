# Textarea 骨架（app/ui/components/textarea.tsx）

做什么：多行文本输入外壳，接 `FieldShell` 与 `FormField` 注入的 `invalid` / `error`，输出标签、描述与错误行；标签唯一形态是字段框内浮动标签，空态文案同样只由标签承担。

## 组合

- [field](./field.md) — 使用其 `FieldShell`、`useFieldIds`、`FieldClassNames`

## 步骤

### 行为 / 状态

- 只导出 `Textarea`（原生 `textarea`），不设独立原子零件。
- `TextareaProps` 为 `React.ComponentProps<"textarea">` 去掉 `className` 后扩展：`value?: string`、`className?: string`、`invalid?: boolean`、`error?: React.ReactNode`、`label` / `description` / `fieldClassNames`，以及 `data-*` 透传。
- 结构：根是 `FieldShell`（内含 headless `Field`），textarea 为输入区、壳拼出的 `<label>` 为 `Field.label` 浮层；`filled` / `disabled` / `invalid` 传入 Field 驱动 `data-float`；无前缀，故 `data-float` = 聚焦或有内容才 `up`，否则落回值线——由 Field 统一判定。
- 校验：`invalid` / `error` 是普通 props，由 `FormField` 经 `{...field}` 注入；不写 `FormField` 即无校验；`invalid` 单独传入也在 textarea 上输出 `aria-invalid` 与 `data-invalid`。
- 空态文案只用 `label`：有 label 时渲染期不写 `placeholder`；裸用（无 label）仍透传原生 `placeholder`。
- `id` 由 `useFieldIds` 算（缺省 `useId`），label `htmlFor`、textarea `id`、`aria-describedby` 同一根；`ref`、原生属性与 `data-*` 透传 textarea。
- `className` / `style` 落 textarea 本身；Field 根类串由皮肤给出（字段框 + 描边，透明面，槽键 `classNames.field`）；`fieldClassNames` 作为槽位覆盖导出给宿主。
- 无内部状态；`disabled` 为原生属性，皮肤按 `disabled` 切类串。