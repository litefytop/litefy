# NativeSelect 皮肤（app/ui/skins/native-select.tsx）

做什么：NativeSelect 皮肤——成品 `NativeSelect`：包装骨架，壳体三槽就地组装（壳三槽归 field 皮肤，用户定 2026-12-14），触发壳与 Select 同观感，两兄弟组件在筛选面板里可直接互换（用户定 2026-12-10）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](./field.md) — 使用其 `fieldClassesByState`、`compactHeightClasses`、`fieldSuffixOverlayClasses`、`fieldSuffixOverlayCompactClasses`、`fieldFloatingLabelClasses`
- [native-select](../components/native-select.md) — 使用其 `NativeSelect`、`NativeSelectProps`

## 步骤

1. 成品 `NativeSelect`：包装骨架，壳体三槽就地组装——field 槽 `fieldClassesByState(disabled, "keyboard")` 打底 + 可用态 `cursor-pointer`（本组件无 `data-open`，不接展开态描边转 primary），suffix 槽取 field 的覆层车道，chevron 本文件自答；触发壳与 Select 同观感，两兄弟组件在筛选面板里可直接互换（用户定 2026-12-10）。
2. 依赖边界（用户定 2026-12-11；2026-12-14 壳体文件与提示共享文件消除后由 field 公共串达成）：原生 select 没有面板、选项行、浮层定位，因此**不得**再从 `./select` 取 `selectSkinProps`——那会把 `select.tsx` + `listbox` + `floating-position` + `use-floating-panel` 整包拉进按需闭包（实测 30KB 陪跑）。壳槽公共面只经 field 皮肤，不拉 select。
3. select 元素本体：`appearance-none` 去 UA 箭头（由覆层 chevron 接管）+ `h-control w-full min-w-0 ps-3 pe-[var(--height-field)] text-left font-field text-sm leading-5 outline-none cursor-pointer`——`pe` 补偿同 Select 触发钮，值文字止步于箭头覆层盒；不再挂 `peer`（提示显形改由骨架的 tooltip 接线，用户定 2026-12-14）；禁用叠 `cursor-not-allowed`。
4. 紧凑档 `size`：与 Select 同两档（`"regular"` 默认 / `"compact"`）——compact select 元素 `ps-2 pe-7`，field / suffix / 浮动标签就地组装出 28px 无圆角档（`compactHeightClasses` 重答高度令牌 + `rounded-none border-hair bg-background shadow-frame`，着装对齐 data-table `panelInput`；suffix 取 `fieldSuffixOverlayCompactClasses`）。
5. 浮动标签：`fieldFloatingLabelClasses` + compact `translate-y-1` + 禁用 `text-disabled-foreground`，同 select.md 第 3 条。
6. 弹出层：交 UA 渲染，昼夜间由方案 `color-scheme` 跟随，不挂任何皮肤类。
7. 键盘提示车道（用户定 2026-12-14）：Tooltip 浮泡承接（Password 同款车道）——`hint` 槽取本文件内联的 tooltip 浮泡串（行布局 `items-center gap-x-2 text-xs text-foreground`，popover UA 盒清零，`hidden pointer-fine:min-sm:[&:popover-open]:flex` 显形条件；定位由骨架的零尺寸锚点 + `data-float-side="top"` / `align="end"` / `gap=8` 交给 floating-position，与原 `absolute -top-7 right-0` 一致）；内容为键帽 `↑↓`（键帽配色 `kbd bg-muted text-muted-foreground` 本文件自答）配 "Select"（缺省英文文案，Command footer 同款惯例）——原生弹层由 UA 渲染、无回车确认的可视对应，只列它真实响应的键位；`hint` / `hintKey` 两槽由皮肤着装；文案由骨架渲染，aria-hidden 装饰行、提示 id 接进 select 的 `aria-describedby`。
8. 专属令牌：无。
