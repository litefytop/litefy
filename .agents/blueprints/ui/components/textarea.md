# Textarea 骨架（app/ui/components/textarea.tsx）

- 职责：多行文本输入外壳，接 Field 机制，输出标签、描述与校验结果；标签唯一形态为字段壳内浮动标签。

## 行为 / 状态

- 只导出 `Textarea`（原生 `textarea`），不设独立原子零件。
- `TextareaProps` 为 `React.ComponentProps<"textarea">` 去掉 `className` 后扩展：`value?: string`、`className?: string`、`invalid?: boolean`、`label` / `description` / `validate` / `validateTrigger` / `fieldClassNames`，以及 `data-*` 透传。
- 浮动标签唯一形态：`label` / `description` / `validate` 任一传入即组装 `Field`（render-prop），`info.label` 由 render-prop 直渲在 textarea 之前（Field relative shell 内），标签沉在输入位当占位、聚焦或非空时上浮缩小（CSS 读法由皮肤 `fieldFloatingLabelClasses` 承担）；四者全无时保持裸 textarea DOM。`invalid` 单独传入也在 textarea 上输出 `aria-invalid` 与 `data-invalid`。
- placeholder 缺省兜底 `" "`（保证 `:placeholder-shown` 浮动机制生效），显式 placeholder 优先。
- `id` 缺省由 `useId` 补齐，Field 模式下 `Field` 生成的 id 优先；`ref`、原生属性与 `data-*` 透传 textarea。
- `className` / `style` 落在 textarea 本身，不额外包根 div；字段壳（label / description / error）由 `Field` 承担，`fieldClassNames` 作为槽位覆盖导出给宿主（如模板把 `root` 放宽到 `max-w-none`）。
- 无内部状态；`disabled` 为原生 textarea 属性，皮肤按 `disabled` 切类串。
