# NumberField 皮肤（app/ui/skins/number-field.tsx）

做什么：NumberField 皮肤——服务数字输入框（`components/number-field.md`）：复用 headless `Field` 定位框；行内步进器壳已拆出（见 `skins/number-stepper.md`），本文件无双形态分支。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeStateSlots`
- [field](./field.md) — 使用其 `fieldAddonClasses`、`fieldChromeClasses`、`fieldClassesByState`、`fieldFloatingLabelClasses` 等
- [number-field](../components/number-field.md) — 使用其 `NumberField`、`NumberFieldProps`

## 步骤

1. 服务数字输入框（`components/number-field.md`）：复用 headless `Field` 定位框；行内步进器壳已拆出（见 `skins/number-stepper.md`），本文件无双形态分支。
2. 壳（用户定 2026-12-09 定位式）：`fieldClasses`（relative flex、`rounded-md border-frame border-border` 描边、**透明面**——不写 `bg-background`、不写 `shadow-frame`，无浅灰填充块）+ `min-h-[calc(var(--height-field)+2px)] items-stretch motion-frame cursor-text`，`focus-within:focus-ring` 焦点环与 `field-invalid` 角色类挂 Field 根（边转 `destructive-fg` + focus-within 危险环，见 `.agents/docs/schemes.md`「共享角色类」第 3 条）；未聚焦时值文字转 `destructive-independent`（`aria-invalid` 读法）；禁用挂 `bg-disabled` 面与 `shadow-frame`（`fieldClassesByState(true)` 底串 + 禁用档叠加：禁用文字色 + `select-none cursor-not-allowed`，不留正常态焦点类）；组内后代强制 `m-0`、无 gap。
3. 三槽：宽度走字段车道 `w-full min-w-0 max-w-[20rem]`；`prefix` → `Field.prefix`、`suffix` → `Field.suffix`（共享附件类 `fieldAddonClasses` / `fieldTrailingClasses`，`px-3` 呼吸、透明融入、文字色继承壳），input 为输入区；字符串 `prefix` / `suffix` 文字整形（`text-sm font-field`）由附件槽类承担，自定义节点直通。
   - 同带：输入区与附件槽 padding 恒定（值文字与图标同轴居中，浮起时零位移，用户定 2026-12-09 聚焦不抖）；插件宽度不参与任何计算。
4. 值区：输入无边框、透明融入壳面，继承壳前景色；值区 `flex-1 min-w-0` 左对齐（`px-3` 记在输入元素上）；选区 `primary` 背景 + `primary-fg` 前景，`aria-invalid` 时值文字转 `destructive-independent`；禁用挂 `pointer-events-none`（原生 `disabled` 保留）；不写 `placeholder:text-transparent`（保留 `placeholder:text-inherit`，字段模式不写 `placeholder`，空态文案由沉底标签承担，值区 padding 恒定）；开发者改大 `max` 时自行经 `classNames.root` 加宽值区。
5. 浮动标签（`label !== undefined`）：`Field.label` 叠 `fieldFloatingLabelClasses`（skins/field.md 共享串，纯浮层由 `bg-background` 遮出豁口，起点 `start-3`）；悬浮由 Field 的 `data-float` 统一判定——有 `prefix` / 聚焦 / 有内容即 `up`，否则落回值线当空态文案（用户定 2026-12-09）。
6. 专属令牌：无。
- 组合导出 `numberFieldSkinProps({ disabled, label })`：整包注入壳串、槽位串与 Field 框（`NumberField` 皮肤本体也经它取串）。
