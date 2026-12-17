# NativeSelect 皮肤（app/ui/skins/native-select.tsx）

做什么：NativeSelect 皮肤——成品 `NativeSelect`：包装骨架，壳体三槽就地组装（壳三槽归 field 皮肤），触发壳与 Select 同观感，两兄弟组件可互换。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [field](./field.md) — 使用其 `fieldClassesByState`、`compactHeightClasses`、`fieldSuffixOverlayClasses`、`fieldSuffixOverlayCompactClasses`、`fieldFloatingLabelClasses`
- [native-select](../components/native-select.md) — 使用其 `NativeSelect`、`NativeSelectProps`

## 步骤

1. 成品 `NativeSelect`：field 槽 `fieldClassesByState(disabled, "keyboard")` 打底 + 可用态 `cursor-pointer`（无 `data-open`，不接展开态描边转 primary），suffix 槽取 field 覆层车道，chevron 本文件自答。
2. 依赖边界：原生 select 没有面板、选项行、浮层定位，**不得**从 `./select` 取 `selectSkinProps`（会把 `select.tsx` + `listbox` + `floating-position` + `use-floating-panel` 拉进按需闭包）；壳槽公共面只经 field 皮肤。
3. select 元素本体：`appearance-none` 去 UA 箭头 + `h-control w-full min-w-0 ps-3 pe-[var(--height-field)] text-left font-field text-sm leading-5 outline-none cursor-pointer`；不挂 `peer`；禁用叠 `cursor-not-allowed`。
4. 紧凑档 `size`：`"regular"`（默认）/ `"compact"`——compact select 元素 `ps-2 pe-7`，field / suffix / 浮动标签就地组装 28px 无圆角档（`compactHeightClasses` 重答高度令牌 + `rounded-none border-hair bg-background shadow-frame`；suffix 取 `fieldSuffixOverlayCompactClasses`）。
5. 浮动标签：`fieldFloatingLabelClasses` + compact `translate-y-1` + 禁用 `text-disabled-fg`，同 select.md 第 3 条。
6. 弹出层：交 UA 渲染，昼夜间由方案 `color-scheme` 跟随，不挂皮肤类。
7. 键盘提示车道：Tooltip 浮泡承接（Password 同款车道）——`hint` 槽取本文件内联的 tooltip 浮泡串（行布局 `items-center gap-x-2 text-xs text-foreground`，popover UA 盒清零，`hidden pointer-fine:min-sm:[&:popover-open]:flex` 显形条件；定位由骨架的零尺寸锚点 + `data-float-side="top"` / `align="end"` / `gap=8` 交 floating-position）；内容为键帽 `↑↓`（`kbd bg-muted text-muted-fg` 本文件自答）配 "Select"；`hint` / `hintKey` 两槽由皮肤着装；文案由骨架渲染，aria-hidden 装饰行、提示 id 接进 select 的 `aria-describedby`。
8. 专属令牌：无。