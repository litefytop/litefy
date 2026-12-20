# DropdownSelect 皮肤（app/ui/skins/dropdown-select.tsx）

做什么：Button 触发形态的成品 `DropdownSelect`——复用 headless Select 的骨架、面板、选项与键盘处理，只换触发件（纯文字裸壳按钮，无箭头）与面板宽度对齐，供顶栏 / 侧栏切换器与窄格使用。与 `select.tsx` 并列独立成文件：Select 的按需闭包不得被带入 `button`。

## 组合

- [button](./button.md) — 使用其 `buttonVariants`、`buttonCompactVariants`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [select](./select.md) — 使用其 `selectClasses`、`SelectClassNames`
- [select](../components/select.md) — 使用其 `Select`、`SelectProps`

## 步骤

1. 依赖方向（禁止反向）：本文件单向从 `./select` 取浮层槽串（面板 / 列表滚动区 / footer / 选项 / 标签 / 空态 / 提示组 / 键帽），`select.tsx` 不导入本文件，也不得为本形态导入 `button`；字段形态按需闭包保持 `field` / `listbox` / `floating-position` 原集合。
2. 触发件：button 的 text 变体——常规 `buttonVariants.text`、紧凑 `buttonCompactVariants.text`，叠 `min-w-0 flex-1 justify-start ps-2 pe-2` 与 `hover:no-underline`（左右对称）；禁用取对应 `disabledText`；不设字段壳（无描边、无 `h-control` 高度档、无浮动标签）。组件 `className` 经 `cn(face, className)` 叠到触发钮按钮类串上（高度 / 内距 / 字号可覆盖，类冲突由 cn 收敛）；不得再串进 `classNames.field` 包裹层。
3. 裸壳与值：`field` 槽 `inline-flex min-w-0 items-center`（不写 `border-frame`、不写固定高度、不吃用户 `className`）；值区 `min-w-0 truncate`，宽由消费者在 `classNames.field` 上给，缺省随内容。包裹层无固定高度，触发钮改高 / 改字号不再溢出包裹层。面板固定下限 `min-w-40`（10rem）。
4. 无后缀箭头：固定 `chevronNode={false}`，Field 后缀整块不挂载，右侧不做预留——`ps-2 pe-2` 左右对称；可点信号由文字按钮的 hover 下划线与焦点环承担；`chevronNode` 在类型上 Omit。
5. 浮层：面板 `w-auto`（不锁触发器宽度），常态叠在 `selectClasses.panel` 上，列表滚动区 / footer / 提示组 / 键帽各槽沿用 `selectClasses` 同名槽（`list` / `footer` / `hint` / `hintKey`）；两档都由 `selectClasses` 打底再覆写。
6. 骨架参数：`align` 缺省 `end`；`matchTriggerWidth={false}` 关闭 `data-float-match-width` 宽度锁；`matchMinWidth` 机制已撤，面板 `w-auto min-w-40` 固定下限、随内容自适应。
7. 字段机制不适用：`label` / `description` / `validate` / `validateTrigger` / `fieldClassNames` 在 `DropdownSelectProps` 类型上 Omit，运行时不做 `if` 分支。
8. 专属令牌：无。