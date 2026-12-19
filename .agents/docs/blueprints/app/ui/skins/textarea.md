# Textarea 皮肤（app/ui/skins/textarea.tsx）

做什么：Textarea 皮肤——根是 headless `Field` 字段框——`fieldClasses`（relative flex、描边、透明面、无阴影）叠 `items-start min-h-20 resize-y max-w-none`；textarea 为输入区（`min-w-0 grow basis-0 self-stretch border-0 px-3 py-3 font-field focus:outline-hidden`，透明融入壳面、不写 `bg-background`），`label` 为 `Field.label` 浮层。多行域是块级控件，字段框与 `fieldChromeClasses.root` 都叠 `max-w-none` 去掉字段车道的 20rem 上限，默认撑满容器宽度（`w-full min-w-0`），需收窄由消费方经 `className` / `fieldClassNames.root` 覆盖。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](./field.md) — 使用其 `fieldChromeClasses`、`fieldFloatingLabelClasses`、`fieldClassesByState`
- [textarea](../components/textarea.md) — 使用其 `Textarea`、`TextareaProps`

## 步骤

1. 多行域：同「做什么」；`focus-within:focus-ring`，无效挂 `field-invalid`；宽度不限（块级控件，字段根与 chrome root 均 `max-w-none`，消费方覆盖仍可收窄）。
2. 禁用态：壳级走 `fieldDisabledClasses`（透明面 + 禁用文字色，无 `bg-disabled`、无阴影），textarea 叠禁用文字色；保留原生 `disabled` 与可缩放布局。
3. 输入区单档：类串固定为 `fieldTextareaClasses`（禁用 `fieldTextareaDisabledClasses`），不设 `placeholder:text-transparent` 档位（`placeholder:text-inherit` 供裸用），`py-3` 恒定；`label !== undefined` 时 `Field.label` 槽取 `fieldLabelClasses(disabled, true)`（`multiline` 把落底档覆盖为 `translate-y-3`，与 `py-3` 首行对齐，不吃单行框的 `--padding-snug` 居中），悬浮由 Field 的 `data-float` 判定——无前缀，聚焦或有内容才悬挂，否则落回值线充当空态文案；禁用叠 `text-disabled-fg`。
4. 字段壳：`fieldChromeClasses` 供 `Field` 的 description / error 节点使用（`root` 叠 `max-w-none` 去 20rem 上限）；Field 根类串从 `./field` 共享串装配。
5. 导出：`Textarea`、`fieldTextareaClasses` / `fieldTextareaDisabledClasses`；头骨架 `className` 落在 textarea 本身，皮肤类串只在皮肤层合并一次。
6. 专属令牌：无。