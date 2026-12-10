# NativeSelect 皮肤（app/ui/skins/native-select.tsx）

1. 成品 `NativeSelect`：包装骨架，着装全部复用 Select 皮肤——经 `selectSkinProps({ disabled, size })` 取 `field` / `suffix` / `chevron` 三槽（蓝图见 select.md 第 1 / 2 条），触发壳与 Select 同观感，两兄弟组件在筛选面板里可直接互换（用户定 2026-12-10）。
2. select 元素本体：`appearance-none` 去 UA 箭头（由覆层 chevron 接管）+ `h-control w-full min-w-0 ps-3 pe-[var(--height-field)] text-left font-field text-sm leading-5 outline-none cursor-pointer`——`pe` 补偿同 Select 触发钮，值文字止步于箭头覆层盒；禁用叠 `cursor-not-allowed`。
3. 紧凑档 `size`：与 Select 同两档（`"regular"` 默认 / `"compact"`）——compact select 元素 `h-7 ps-2 pe-7`，field / suffix / 浮动标签由 `selectSkinProps({ size: "compact" })` 给出 28px 无圆角档（`min-h-7 h-7 rounded-none border-hair bg-background shadow-frame`，着装对齐 data-table `panelInput`）。
4. 浮动标签：`fieldFloatingLabelClasses` + compact `translate-y-1` + 禁用 `text-disabled-foreground`，同 Select 第 3 条。
5. 弹出层：交 UA 渲染，昼夜间由方案 `color-scheme` 跟随，不挂任何皮肤类。
6. 专属令牌：无。
