# Textarea 骨架（app/ui/components/textarea.tsx）

- 职责：多行文本输入外壳，接 Field 机制，输出标签、描述与校验结果。

## 行为 / 状态

- 只导出 `Textarea`（原生 `textarea`），不设独立原子零件。
- `TextareaProps` 为 `React.ComponentProps<"textarea">` 去掉 `className` 后扩展：`value?: string`、`className?: string`、`invalid?: boolean`、`label` / `labelLayout` / `description` / `validate` / `validateTrigger` / `fieldClassNames`，以及 `data-*` 透传。
- `labelLayout` 取 `FieldLabelLayout`（`cell` | `vertical` | `horizontal`；用户定 2026-12-02：新增 `cell` 浮动标签变体）。`cell` 布局下标签由骨架渲染进 Field 的 relative shell 内（textarea 之前），占位文案缺省兜底为 `" "`（保证 `:placeholder-shown` 浮动机制生效），显式 placeholder 优先；Form 容器下发的同名布局经 `useFieldLabelLayout` 解析，显式 prop 优先。
- `label` / `labelLayout` / `description` / `validate` 任一传入即组装 `Field`（render-prop），textarea 上接线 `id` / `name` / `aria-describedby` / `aria-invalid` / `data-invalid`；四者全无时保持裸 textarea DOM。`invalid` 单独传入也在 textarea 上输出 `aria-invalid` 与 `data-invalid`。
- `id` 缺省由 `useId` 补齐，Field 模式下 `Field` 生成的 id 优先；`ref`、原生属性与 `data-*` 透传 textarea。
- `className` / `style` 落在 textarea 本身，不额外包根 div；字段壳（label / description / error）由 `Field` 承担，`fieldClassNames` 作为槽位覆盖导出给宿主（如模板把 `root` 放宽到 `max-w-none`）。
- 无内部状态；`disabled` 为原生 textarea 属性，皮肤按 `disabled` 切类串。
