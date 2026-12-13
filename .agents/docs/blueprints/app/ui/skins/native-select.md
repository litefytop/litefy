# NativeSelect 皮肤（app/ui/skins/native-select.tsx）

做什么：NativeSelect 皮肤——成品 `NativeSelect`：包装骨架，外框/箭头覆层/箭头三槽取自 `select-shell.ts` 的 `selectShellSlots({ disabled, size })`（蓝图见 skins/select-shell.md），触发壳与 Select 同观感，两兄弟组件在筛选面板里可直接互换（用户定 2026-12-10）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](./field.md) — 使用其 `fieldFloatingLabelClasses`
- [hint](./hint.md) — 使用其 `hintFloatClasses`、`hintKeyClasses`、`hintRowClasses`
- [native-select](../components/native-select.md) — 使用其 `NativeSelect`、`NativeSelectProps`
- [select-shell](./select-shell.md) — 使用其 `selectShellSlots`、`SelectSize`

## 步骤

1. 成品 `NativeSelect`：包装骨架，外框/箭头覆层/箭头三槽取自 `select-shell.ts` 的 `selectShellSlots({ disabled, size })`（蓝图见 skins/select-shell.md），触发壳与 Select 同观感，两兄弟组件在筛选面板里可直接互换（用户定 2026-12-10）。
2. 依赖边界（用户定 2026-12-11）：原生 select 没有面板、选项行、浮层定位，因此**不得**再从 `./select` 取 `selectSkinProps`——那会把 `select.tsx` + `listbox` + `floating-position` + `use-floating-panel` 整包拉进按需闭包（实测 30KB 陪跑）。三个壳体槽是唯一共用面。
3. select 元素本体：`appearance-none` 去 UA 箭头（由覆层 chevron 接管）+ `h-control w-full min-w-0 ps-3 pe-[var(--height-field)] text-left font-field text-sm leading-5 outline-none cursor-pointer`——`pe` 补偿同 Select 触发钮，值文字止步于箭头覆层盒；叠 `peer` 供浮动提示的 `peer-focus-visible` 显形（skins/hint.md 浮动车道的依赖）；禁用叠 `cursor-not-allowed`。
4. 紧凑档 `size`：与 Select 同两档（`"regular"` 默认 / `"compact"`）——compact select 元素 `h-7 ps-2 pe-7`，field / suffix / 浮动标签由 `selectShellSlots({ size: "compact" })` 给出 28px 无圆角档（`min-h-7 h-7 rounded-none border-hair bg-background shadow-frame`，着装对齐 data-table `panelInput`）。
5. 浮动标签：`fieldFloatingLabelClasses` + compact `translate-y-1` + 禁用 `text-disabled-foreground`，同 select.md 第 3 条。
6. 弹出层：交 UA 渲染，昼夜间由方案 `color-scheme` 跟随，不挂任何皮肤类。
7. 键盘提示车道（用户定 2026-12-11）：浮动键帽提示（Password 同款车道，skins/hint.md 浮动车道）——提示节点 `hintFloatClasses`（`absolute -top-7 right-0`，仅细指针非窄屏显形、select 聚焦 opacity 显形）叠 `hintRowClasses` 行距；内容为键帽 `↑↓`（`hintKeyClasses`）配 "Select"（缺省英文文案，Command footer 同款惯例）——原生弹层由 UA 渲染、无回车确认的可视对应，只列它真实响应的键位；`hint` / `hintKey` 两槽由皮肤着装；文案由骨架渲染，aria-hidden 装饰行、提示 id 接进 select 的 `aria-describedby`。
8. 专属令牌：无。
