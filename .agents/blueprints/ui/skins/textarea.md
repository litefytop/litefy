# Textarea 皮肤（app/ui/skins/textarea.tsx）

1. 多行域：`block w-full min-w-0 max-w-[20rem]` 字段车道 + `min-h-20` + `resize-y` + `rounded-md` + `border-frame border-border` + `px-3 py-3` + `motion-frame font-field`；静置面 `bg-background` 配 `text-foreground`，占位符 `placeholder:text-foreground`，`shadow-frame`，焦点 `focus:outline-none focus:focus-ring`，无效挂 `field-invalid`（`data-invalid` / `aria-invalid` 双 hook）。
2. 禁用态：单容器直接换禁用类串——`cursor-not-allowed bg-disabled text-disabled-foreground shadow-frame placeholder:text-disabled-foreground`，保留原生 `disabled` 与可缩放布局，不用 `pointer-events-none`。
3. 浮动标签唯一形态（判据 `label !== undefined`）：textarea 换 `fieldTextareaFloatingClasses` / `fieldTextareaFloatingDisabledClasses`——基础串叠 `pt-6 pb-1 placeholder:text-transparent`（占位文案隐身、顶部让位浮动标签，多行域顶部空间比 Input 的 `pt-4` 更高）；label 槽叠 `fieldFloatingLabelClasses`（skins/form.md 共享串），禁用浮动档叠 `text-disabled-foreground`；无 label 时走常规占位档，占位文案可见。
4. 字段壳：`fieldChromeClasses` 供 `Field` 的 label / description / error 节点使用；无布局切换分支。
5. 导出：`Textarea`（头骨架 + 类名）、`fieldTextareaClasses` / `fieldTextareaFloatingClasses` / `fieldTextareaDisabledClasses` / `fieldTextareaFloatingDisabledClasses`（供模板组合）；头骨架 `className` 落在 textarea 本身，皮肤类串只在皮肤层合并一次。
6. 专属令牌：无。
