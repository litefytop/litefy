# Form 皮肤（app/ui/skins/form.tsx）

做什么：Form 皮肤——`<form>` 元素 `w-full min-w-0 flex flex-col gap-4`（结构车道，不设宽度上限）；结构槽默认类——body `grid justify-center gap-4`（列轨模板由骨架内联给出）、header `flex justify-center text-center`、footer `flex justify-center gap-2`；`size` prop 已删除，宽度由 body 列轨（字段车道 20rem × columns）决定；`FormSubmit` 是 headless Button，直接叠 `buttonVariants.primary`——不另写按钮框；无 children 时补挂 `pure-icon` 类。

## 组合

- [button](./button.md) — 使用其 `buttonVariants`
- [cn](../utils/cn.md) — 使用其 `cn`
- [form](../components/form.md) — 使用其 `Form`、`FormSubmit`、`FormContext`

## 步骤

1. Form 本体无视觉外观：同「做什么」。
2. 专属令牌：无。
3. 字段 chrome（`fieldChromeClasses`，住户 `skins/field.tsx`，见 `skins/field.md`）：root 承载字段行布局并同值上限 `w-full min-w-0 max-w-[20rem]`——字段行、控件、按钮三者同宽对齐；label / required / description / error 槽位固定单一形态，error 槽绝对定位覆盖控件区。
4. 浮动标签共享串 `fieldFloatingLabelClasses`（同一份供 Input / Textarea / NumberField / Password / Select / MultiSelect 共用，住户 `skins/field.tsx`，见 `skins/field.md` 第 4 条）。
   - 悬浮判据：只读 headless `Field` 根上的 `data-float`，`Boolean(label) && (prefix || focused || filled)` 即 `up`；不再用 `:placeholder-shown` / `:focus` 兄弟选择器另算，不需要 `fieldFloatingLabelPinnedClasses`。
   - 落回唯一场景：无前缀、未聚焦、无内容——标签 `translate-y-3` 沉到值线当占位。
   - 禁用时宿主叠 `text-disabled-fg`；`label` 有内容才走浮层档（空串 / `null` / `false` 视为无标签）。