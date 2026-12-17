# NumberField 皮肤（app/ui/skins/number-field.tsx）

做什么：NumberField 皮肤——服务数字输入框（`components/number-field.md`）：复用 headless `Field` 定位框；行内步进器壳已拆出（见 `skins/number-stepper.md`），本文件无双形态分支。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`
- [field](./field.md) — 使用其 `fieldAddonClasses`、`fieldChromeClasses`、`fieldClassesByState`、`fieldFloatingLabelClasses` 等
- [number-field](../components/number-field.md) — 使用其 `NumberField`、`NumberFieldProps`

## 步骤

1. 服务对象：同「做什么」。
2. 壳：`fieldClasses`（relative flex、`rounded-md border-frame border-border` 描边、**透明面**——不写 `bg-background`、不写 `shadow-frame`）+ `min-h-[calc(var(--height-field)+2px)] items-stretch motion-frame cursor-text`，`focus-within:focus-ring` 与 `field-invalid` 角色类挂 Field 根（见 `schemes.md`「共享角色类」第 3 条）；未聚焦时值文字转 `destructive-independent`；禁用挂 `bg-disabled` 面与 `shadow-frame`（`fieldClassesByState(true)` 底串 + 禁用文字色 + `select-none cursor-not-allowed`，不留正常态焦点类）；组内后代强制 `m-0`、无 gap。
3. 三槽：宽度走字段车道 `w-full min-w-0 max-w-[20rem]`；`prefix` → `Field.prefix`、`suffix` → `Field.suffix`（`fieldAddonClasses` / `fieldTrailingClasses`，`px-3`、透明融入、文字色继承壳），input 为输入区；字符串 `prefix` / `suffix` 文字整形（`text-sm font-field`）由附件槽类承担。
   - 同带：输入区与附件槽 padding 恒定；插件宽度不参与任何计算。
4. 值区：输入无边框、透明融入壳面，继承壳前景色；`flex-1 min-w-0` 左对齐（`px-3` 记在输入元素上）；选区 `primary` 背景 + `primary-fg` 前景，`aria-invalid` 时值文字转 `destructive-independent`；禁用挂 `pointer-events-none`（原生 `disabled` 保留）；保留 `placeholder:text-inherit`（字段模式不写 `placeholder`，空态文案由沉底标签承担）；开发者改大 `max` 时自行经 `classNames.root` 加宽值区。
5. 浮动标签（`label !== undefined`）：`Field.label` 叠 `fieldFloatingLabelClasses`（起点 `start-3`）；悬浮由 Field 的 `data-float` 判定——有 `prefix` / 聚焦 / 有内容即 `up`，否则落回值线当空态文案。
6. 专属令牌：无。
- 组合导出 `numberFieldSkinProps({ disabled, label })`：整包注入壳串、槽位串与 Field 框（`NumberField` 皮肤本体也经它取串）。