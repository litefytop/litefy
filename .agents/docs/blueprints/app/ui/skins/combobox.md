# Combobox 皮肤（app/ui/skins/combobox.tsx）

做什么：Combobox 皮肤——内部装配 Picker（字段组 + 面板）与 ListBox。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [combobox](../components/combobox.md) — 使用其 `Combobox`、`ComboboxProps`
- [field](./field.md) — 使用其 `fieldClasses`、`fieldDisabledClasses`、`fieldFloatingLabelClasses`
- [hint](./hint.md) — 使用其 `hintFooterClasses`、`hintKeyClasses`、`hintRowClasses`
- [listbox](./listbox.md) — 使用其 `listBoxClasses`、`listBoxPanelRowClasses`、`listBoxViewportClasses`
- [picker](./picker.md) — 使用其 `pickerClasses`

## 步骤

1. 组合：内部装配 Picker（字段组 + 面板）与 ListBox。容器吃 `fieldClasses`（字段框正本见 `skins/field.md`；flex、cursor-text、圆角描边、高度、无效态与 focus-within 焦点环均由它自带）+ `relative`——根不再用 `pickerClasses.root`；前后缀槽自带间距，容器不再加 `gap-x-2`。
2. 裸输入框（`input`）：`min-w-0 grow basis-0 self-stretch border-0 bg-transparent px-3 py-0 outline-none font-field text-sm`——透明融入壳面，内边距由输入框自持（去掉缺省前缀图标后左端不再靠 44px 图标槽撑开），文字继承壳的前景；有 trailing 时 `data-[trailing=true]:pr-9` 给右端钉住的后缀留位；装饰不内嵌，光标态随容器 `cursor-text`；禁用由壳级 `disabled` 选择独立禁用类串承担禁用观感，内层输入挂 `pointer-events-none`（原生 `disabled` 保留），禁用颜色由壳承担。
3. 标签（`label`）：`"block select-none text-sm control-label"` + `fieldFloatingLabelClasses`（全库浮动标签正串，禁用叠 `text-disabled-foreground`）——空值未聚焦时停在值线上就是唯一空态文案（**不提供 placeholder**，用户定 2026-12-12）；`start-3` 与输入框 `px-3` 对齐。
4. 前缀（`leading`）：控制档槽位 `inline-flex w-control shrink-0 self-stretch items-center justify-center`——44×44 整槽、图标居中；**骨架不再缺省渲染 `Search` 图标**（前缀存在时 Field 的浮动标签恒浮起，用户定 2026-12-12），需要装饰由消费方自己传。
5. 后缀（`trailing`）：控制档槽位钉在容器右端 `pointer-events-none absolute inset-y-0 right-0 inline-flex w-control items-center justify-center`——44×44 整槽、图标居中（视觉内缩不贴边）；有 trailing 时输入框 `data-[trailing=true]:pr-9` 给图标让位。
6. 面板：`pickerClasses.content`（圆角补偿 `p-[calc(var(--radius-md)/2)]` 已随配方自带，律见 `.agents/docs/schemes.md`「浮层与面板」第 1 条），锚定字段组容器、宽度锁容器。
7. 面板内视口：`listBoxViewportClasses` + `max-h-64` 上限——去 ListBox 自己的框（`border-0`）且不设自身圆角（圆角归面板，行 hover 由面板内边距兜住）。行（用户定 2026-12-12 车道收口）：直接取 `listBoxPanelRowClasses`（即 `listBoxClasses.item`）——不再自拼行串，也就不存在误吃「独立列表品牌字」配方导致键盘只剩字色变化的问题；指针由骨架接管同一 highlightIndex（ui/components/listbox.md），不写 `hover:` 半边。`list` 槽逐键经 `mergeSlots` 与默认合并（viewport 合入 `viewportInPanel`、item 合入同一面板行串），消费方覆盖只写差异类、不整串替换——合并律同全库槽位约定（用户定 2026-11-28）。
8. 面板与面板内默认组件一律 `background`（用户定 2026-11-26）：面板沿用 Picker 的 background 底；面板内视口与条目透明融进面板、读面板继承的前景色，不铺 `muted`；自带面的件才挂 `bg-muted` 配 `muted-foreground`。
9. 键盘提示车道（用户定 2026-12-11）：面板视口下方 footer 提示行——`footer` / `hint` / `hintKey` 三槽：footer 串取 `hintFooterClasses`（skins/hint.md 面板车道：顶部发丝分隔、面板展开期间常驻、触屏与窄屏整条隐藏），提示组走 `hintRowClasses`，键帽走 `hintKeyClasses`；内容为键帽 `↑` `↓` 配 "Move"、`↵` 配 "Select"、`esc` 配 "Close"（骨架渲染，缺省英文文案，Command footer 同款惯例，aria-hidden 装饰行）。
10. 专属令牌：无。
