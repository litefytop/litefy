# Textarea 皮肤（app/ui/skins/textarea.tsx）

做什么：Textarea 皮肤——多行域（用户定 2026-12-09 字段框 Field）：根是 headless `Field` 字段框——`fieldClasses`（relative flex、描边、`透明面`、无阴影）叠 `items-start min-h-20 resize-y`；textarea 为输入区（`min-w-0 grow basis-0 self-stretch border-0 px-3 py-3 font-field focus:outline-hidden`，透明融入壳面、不写 `bg-background`），`label` 为 `Field.label` 浮层（浮起嵌进上边线豁口）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](./field.md) — 使用其 `fieldChromeClasses`、`fieldFloatingLabelClasses`、`fieldClassesByState`
- [textarea](../components/textarea.md) — 使用其 `Textarea`、`TextareaProps`

## 步骤

1. 多行域（用户定 2026-12-09 字段框 Field）：根是 headless `Field` 字段框——`fieldClasses`（relative flex、描边、`透明面`、无阴影）叠 `items-start min-h-20 resize-y`；textarea 为输入区（`min-w-0 grow basis-0 self-stretch border-0 px-3 py-3 font-field focus:outline-hidden`，透明融入壳面、不写 `bg-background`），`label` 为 `Field.label` 浮层（浮起嵌进上边线豁口）。`focus-within:focus-ring`，无效挂 `field-invalid`。
2. 禁用态：壳级走 `fieldDisabledClasses`（透明面 + 禁用文字色，无 `bg-disabled` 填充块、无阴影），textarea 叠禁用文字色；保留原生 `disabled` 与可缩放布局。
3. 输入区单档（用户定 2026-12-09：字段与 placeholder 冲突，统一不要 placeholder）：类串固定为 `fieldTextareaClasses`（禁用一个 `fieldTextareaDisabledClasses`），不再设 `placeholder:text-transparent` 档位（`placeholder:text-inherit` 供裸用），`py-3` 恒定——首行文字全程钉在 12px 起，浮起标签嵌边线不占值区，聚焦不位移；`label !== undefined` 时 `Field.label` 槽叠 `fieldFloatingLabelClasses`（skins/field.md 共享串，MUI notch 浮层），悬浮由 Field 的 `data-float` 判定——无前缀，故聚焦或有内容才悬挂，否则落回值线充当空态文案；禁用叠 `text-disabled-foreground`。裸用 textarea 的原生 placeholder 由元素自身继承前景色。
4. 字段壳：`fieldChromeClasses` 供 `Field` 的 description / error 节点使用；Field 根类串由本文件从 `./field` 的共享串装配，无布局切换分支。
5. 导出：`Textarea`（头骨架 + 类名）、`fieldTextareaClasses` / `fieldTextareaDisabledClasses`（供模板组合）；头骨架 `className` 落在 textarea 本身，皮肤类串只在皮肤层合并一次。
6. 专属令牌：无。
