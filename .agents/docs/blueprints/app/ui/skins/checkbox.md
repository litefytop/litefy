# Checkbox 皮肤（app/ui/skins/checkbox.tsx）

做什么：Checkbox 皮肤——label 行盒承担 44 下限（`min-h-control min-w-control`），隐藏 input 保持 `size-6` 小方块居中（`opacity-0`）；隐藏 input 显式 `cursor-pointer`；禁用态由 `disabled` 选独立禁用类串，input 与 label 显式 `cursor-not-allowed`。

## 组合

- [checkbox](../components/checkbox.md) — 使用其 `Checkbox`、`CheckboxGroup`、`CheckboxProps`、`CheckboxGroupProps`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`

## 步骤

1. 命中区车道：label 行盒承担 44 下限，隐藏 input 保持 `size-6` 居中（`opacity-0`），不放大到 44；禁用态由 `disabled` 选独立禁用类串，input 与 label 显式 `cursor-not-allowed`。
2. 指示框：`size-4` + `rounded-(--radius-check)`（读方案派生令牌，钳在 4px 上限，见 `schemes.md`「圆角」第 5 条）+ `border-hair` 描边——三态同框：未选中空心（`bg-background` 不透明衬底 + `shadow-unchecked` 外环：画布色间隙 2px + `foreground` 外环 2px，与 `shadow-checked` 足迹同 24px）；半选与选中同为实心，由骨架 `data-selected` 取态——底色 `bg-primary` 吃满整盒、免边框、文字色换 `primary-fg`，共享 `shadow-checked` 双层光环，以图标区分：选中 `Check`、半选 `Minus`；`has-[:focus-visible]:focus-ring-halo` 焦点环（见 `schemes.md`「共享角色类」第 6 条）；`motion-frame`。
3. 图标：`size-3` + `stroke-3`，`peer-checked` / `peer-indeterminate` 显形（透明度过渡 `duration-sm`）。
4. label 行：字号行高方案自答 + `font-field` + `gap-x-4`；禁用时以禁用类串替换正常文字、指示框与光标样式，使用 `disabled` / `disabled-fg`，保留布局。
5. 文本层（`lineThrough` 开启才在 DOM）：label 行挂 `group/label`，`checkboxPartClasses.text` 以 `group-has-[:checked]/label:not-group-has-[:indeterminate]/label:line-through` 从 label 取态（decoration 色随文字色，不设过渡）。
6. 覆盖折入：headless 把 `classNames.label` 与 `className` 挂同一元素，皮肤把消费方 `className` 折进 label 槽。
7. 组合导出：`checkboxPartClasses`（input / indicator / label）供 Transfer 行、Table 批量行等复用。
8. CheckboxGroup：纵向紧贴栈（禁纵向间距）；组标签与 Field label 同档（`block w-full ps-2 mb-1 select-none text-sm font-label tracking-label case-label`），与选项间 4px；分节标题 `text-sm` + `font-label tracking-label case-label` + `foreground`，小节标题同款。
9. 尺寸档位：单一 44px 档，无 `size` prop、无 compact / dense 档。
10. 专属令牌：无。
（frame 阴影）承载面阴影并入 `--shadow-unchecked`，不再单独挂 `shadow-frame` 类。