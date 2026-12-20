# CheckListBox 皮肤（app/ui/skins/check-list-box.tsx）

做什么：CheckListBox 皮肤——行式复选清单。框与滚动复用 [listbox](./listbox.md) 皮肤的视口类串，逻辑复用 [checkbox](./checkbox.md) 骨架的 `CheckboxGroup`；复选框保留浏览器原生外观，只用 `accent-primary` 取主色令牌。逻辑见 [check-list-box 骨架](../components/check-list-box.md)。

## 组合

- [checkbox](../components/checkbox.md) — 使用其 `CheckboxGroup` 骨架（不经 checkbox 皮肤，避免套用自定义指示器）
- [listbox](./listbox.md) — 使用其 `listBoxClasses`、`listBoxViewportClasses`、`listBoxWidthClasses`
- [check-list-box](../components/check-list-box.md) — 使用其 `CheckListBoxOptionConfig`、`CheckListBoxOptionGroup`、`CheckListBoxProps`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`

## 步骤

1. 视口：`className` 落在组根——默认独立形态 `listBoxClasses.viewport` + `listBoxWidthClasses.sm`（宽上限 20rem）；`bare`（默认 false）为真时换 `listBoxViewportClasses`，消费方 `className` 追加在最后。
2. 行：每个选项传入完整槽位类串——常规行 `flex-row-reverse justify-between` + `flex min-h-control items-center gap-x-4 px-3 py-snug border-b-hair border-border text-sm leading-5 font-field select-none last:border-b-0 cursor-pointer text-foreground hover:bg-accent hover:text-accent-fg motion-frame`；禁用行同布局换 `cursor-not-allowed bg-disabled text-disabled-fg`。标签文字靠左、复选框靠右。
3. 复选框：原生 `input[type=checkbox]` 可见——`size-4 shrink-0 accent-primary`（禁用 `cursor-not-allowed accent-primary`）；指示器包装 span 只做 `inline-flex shrink-0 items-center`，内置 Check 图标以 `hidden` 藏掉。选项自带的 `classNames` 经 `mergeSlots` 后缀覆盖。
4. 分组条目：`classNames.label` `px-3 py-snug border-b-hair border-border text-sm leading-5 font-label tracking-label case-label`；`classNames.section` 取 `flex flex-col`；组标签 `block w-full ps-2 mb-1 select-none text-sm font-label tracking-label case-label`。
5. 专属令牌：无。

## 导出

- `CheckListBox` 成品皮肤（转出骨架的 `CheckListBoxProps`、`CheckListBoxOptionConfig`、`CheckListBoxOptionGroup` 类型）