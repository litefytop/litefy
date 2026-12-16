# DropdownSelect 皮肤（app/ui/skins/dropdown-select.tsx）

做什么：Button 触发形态的成品 `DropdownSelect`——复用 headless Select 的骨架、面板、选项与键盘处理，只换触发件（纯文字裸壳按钮，无箭头）与面板宽度对齐，供顶栏 / 侧栏切换器与窄格使用。与 `select.tsx` 并列独立成文件（用户定 2026-12-13）：Select 的按需闭包不得因为这一形态被带入 `button`。

## 组合

- [button](./button.md) — 使用其 `buttonVariants`、`buttonCompactVariants`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [select](./select.md) — 使用其 `selectClasses`、`SelectClassNames`
- [select](../components/select.md) — 使用其 `Select`、`SelectProps`

## 步骤

1. 依赖方向（用户定 2026-12-13，禁止反向）：本文件单向从 `./select` 取浮层槽串（面板 / 列表滚动区 / footer / 选项 / 标签 / 空态 / 提示组 / 键帽），`select.tsx` 不导入本文件，也不得为了本形态导入 `button`。字段形态的按需闭包保持 `field` / `listbox` / `floating-position` 原集合（壳体文件与提示共享文件已消除，用户定 2026-12-14）。
2. 触发件：button 的 text 变体——常规 `buttonVariants.text`、紧凑 `buttonCompactVariants.text`，叠 `min-w-0 flex-1 justify-start ps-2 pe-2` 与 `hover:no-underline`（右内距与左对称，不再为后缀预留 28px，用户定 2026-12-13）；禁用取对应 `disabledText`；不设字段壳（无描边、无 `h-control` 高度档、无浮动标签）。
3. 裸壳与值：`field` 槽 `inline-flex min-w-0 items-center`（不写 `border-frame`、不写固定高度）；值区 `min-w-0 truncate`，宽由消费者在 `classNames.field` 上给，缺省随内容。窄格选择器选本形态而不是压窄 `Select`：面板固定下限 `min-w-40`（10rem），底部提示行最窄也只会折两行。
4. 无后缀箭头（用户定 2026-12-13）：固定 `chevronNode={false}`，Field 后缀整块不挂载，右侧不做任何预留——`ps-2 pe-2` 左右对称；可点信号由文字按钮自带的 hover 下划线与焦点环承担。`chevronNode` 在类型上 Omit，不提供换箭头通道。
5. 浮层：面板 `w-auto`（不锁触发器宽度），常态叠在 `selectClasses.panel` 上，列表滚动区 / footer / 提示组 / 键帽各槽沿用 `selectClasses` 同名槽（`list` / `footer` / `hint` / `hintKey`）；两档都由 `selectClasses` 打底再覆写，不复制基础串。
6. 骨架参数：`align` 缺省 `end`（贴触发器右端展开）；`matchTriggerWidth={false}` 关闭 `data-float-match-width` 宽度锁；面板宽度策略见 utils/floating-position.md——`matchMinWidth` 机制已撤（用户定 2026-12-14），面板 `w-auto min-w-40` 固定下限、随内容自适应。
7. 字段机制不适用：`label` / `description` / `validate` / `validateTrigger` / `fieldClassNames` 在 `DropdownSelectProps` 类型上 Omit，运行时不做 `if` 分支。
8. 专属令牌：无。
