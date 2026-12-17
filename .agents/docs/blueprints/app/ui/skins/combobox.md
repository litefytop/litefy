# Combobox 皮肤（app/ui/skins/combobox.tsx）

做什么：Combobox 皮肤——内部装配 `ComboboxField`（字段组 + 面板）与 ListBox；`ComboboxField` 皮肤本体也住这里。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [combobox](../components/combobox.md) — 使用其 `Combobox`、`ComboboxProps`、`ComboboxField`、`ComboboxFieldProps`
- [field](./field.md) — 使用其 `fieldClasses`、`fieldDisabledClasses`、`fieldFloatingLabelClasses`
- [listbox](./listbox.md) — 使用其 `listBoxClasses`、`listBoxPanelRowClasses`、`listBoxViewportClasses`
- [popover](./popover.md) — 使用其 `popoverPanelLayoutClasses`

## 步骤

1. 组合：容器吃 `fieldClasses`（见 `skins/field.md`）+ `relative`——根不再用 `ComboboxField` 的根串；前后缀槽自带间距，容器不加 `gap-x-2`。
2. 裸输入框（`input`）：`min-w-0 grow basis-0 self-stretch border-0 bg-transparent px-3 py-0 outline-none font-field text-sm`——透明融入壳面；有 trailing 时 `data-[trailing=true]:pr-9`；禁用由壳级 `disabled` 承担，内层输入挂 `pointer-events-none`（原生 `disabled` 保留）。
3. 标签（`label`）：`"block select-none text-sm control-label"` + `fieldFloatingLabelClasses`（禁用叠 `text-disabled-fg`）——空值未聚焦时停在值线上即唯一空态文案（**不提供 placeholder**）；`start-3` 与输入框 `px-3` 对齐。
4. 前缀（`leading`）：`inline-flex w-control shrink-0 self-stretch items-center justify-center`——44×44 整槽；**骨架不缺省渲染 `Search` 图标**（前缀存在时浮动标签恒浮起），装饰由消费方传。
5. 后缀（`trailing`）：`pointer-events-none absolute inset-y-0 right-0 inline-flex w-control items-center justify-center`——44×44 整槽。
6. 面板：`comboboxFieldClasses.content`（圆角补偿 `p-[calc(var(--radius-md)/2)]` 随配方自带），锚定字段组容器、宽度锁容器。
7. 面板内视口：`listBoxViewportClasses` + `max-h-64`——`border-0` 且不设自身圆角。行直接取 `listBoxPanelRowClasses`（即 `listBoxClasses.item`）；指针由骨架接管同一 `highlightIndex`，不写 `hover:` 半边。`list` 槽逐键经 `mergeSlots` 与默认合并（viewport 合入 `viewportInPanel`、item 合入同一面板行串），消费方覆盖只写差异类。
8. 面板与面板内默认组件一律 `background`：面板沿用 `ComboboxField` 的 background 底；视口与条目透明融进面板，不铺 `muted`；自带面的件才挂 `bg-muted` 配 `muted-fg`。
9. 键盘提示车道：面板视口下方 footer 提示行——`footer` / `hint` / `hintKey` 三槽本文件内联自答（footer 顶部发丝分隔、面板展开期间常驻、触屏与窄屏整条隐藏；`hint` 行串 `items-center gap-x-2 text-xs text-foreground`；`hintKey` `kbd bg-muted text-muted-fg`）；内容为键帽 `↑` `↓` 配 "Move"、`↵` 配 "Select"、`esc` 配 "Close"（骨架渲染，aria-hidden 装饰行）。
10. 专属令牌：无。

## ComboboxField 皮肤（同文件）

11. 导出 `ComboboxField` 与 `comboboxFieldClasses`（`root` / `input` / `trailing` / `label` / `content`）。
12. 根串 `group relative w-full min-w-0 max-w-[20rem] text-foreground`；输入框走「自带描边 + `shadow-base` + `data-[trailing=true]:pr-9`」独立配方（`field-invalid` / `focus-visible:focus-ring` / `aria-invalid:text-destructive-independent`），禁用档换 `bg-disabled` + `text-disabled-fg` + `cursor-not-allowed`；外观经 `mergeSlots` 合并。
13. 后缀串 `pointer-events-none absolute right-2 top-1/2 -translate-y-1/2`；标签串同第 3 条。
14. 面板串 = `popoverWidthClasses` 同款宽度帽（`w-fit min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))]`）+ `popoverPanelLayoutClasses`。