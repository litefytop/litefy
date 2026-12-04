# Textarea 皮肤（app/ui/skins/textarea.tsx）

1. 多行域：`block w-full min-w-0 max-w-[20rem]` 字段车道 + `min-h-20` + `resize-y` + `rounded-md` + `border-frame border-border` + `px-3 py-3` + `motion-frame font-field`；静置面 `bg-background` 配 `text-foreground`，占位符 `placeholder:text-foreground`，`shadow-frame`，焦点 `focus:outline-none focus:focus-ring`，无效挂 `field-invalid`（`data-invalid` / `aria-invalid` 双 hook）。
2. 禁用态：单容器直接换禁用类串——`cursor-not-allowed bg-disabled text-disabled-foreground shadow-frame placeholder:text-disabled-foreground`，保留原生 `disabled` 与可缩放布局，不用 `pointer-events-none`。
3. cell 变体（浮动标签，用户定 2026-12-02）：textarea 换 `fieldTextareaCellClasses` / `fieldTextareaCellDisabledClasses`——基础串叠 `pt-4 pb-1 placeholder:text-transparent`（占位文案隐身、顶部让位浮动标签）；label 槽叠 `fieldFloatingLabelClasses`（2026-12-03 从共享 utility 回写 form.tsx 的浮动标签类串，禁用加 `text-disabled-foreground`）。变体由 `labelLayout === "cell"` 判定。
4. 字段壳：`fieldChromeClasses` 供 `Field` 的 label / description / error 节点使用；水平布局由 `fieldChromeClasses.root` 的 `data-[label-layout=horizontal]` 承担。
5. 导出：`Textarea`（头骨架 + 类名）、`fieldTextareaClasses` 与 `fieldTextareaDisabledClasses`（保留旧名供模板组合）；头骨架 `className` 落在 textarea 本身，皮肤类串只在皮肤层合并一次。
6. 专属令牌：无。
