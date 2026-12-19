# FilterCombobox 皮肤（app/ui/skins/filter-combobox.tsx）

做什么：FilterCombobox 皮肤——包装 headless `FilterCombobox`，注入 `filterComboboxClasses` 与 `renderOption` 缺省通道；复用 `buttonVariants`、`cn`、`mergeSlots`；文本钮复用 `Button` text 变体类串，纯图标钮复用 `buttonTextFieldClasses` + `buttonTextIconFaceClasses`；清空钮作为输入条后缀段保留自有背景。

## 组合

- [button](./button.md) — 使用其 `buttonVariants`、`buttonTextFieldClasses`、`buttonTextIconFaceClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [dialog](./dialog.md) — 使用其 `dialogPartClasses`
- [filter-combobox](../components/filter-combobox.md) — 使用其 `FilterCombobox`、`FilterComboboxProps`、`FilterOptionRenderArgs`
- [listbox](./listbox.md) — 使用其 `listBoxOptionActiveClasses`

## 步骤

1. 全件读统一控件档（`--height-control`：桌面 36px / 触控 44px），无 `size` prop、无紧凑档。root 为 `flex min-w-0 shrink-0 flex-col`，按 trigger 内容宽收缩——**root 不挂 `@container`**（`container-type: inline-size` 会让 root 塌缩到近零宽）；消费者 `className` 与 `classNames.root` 经 `cn` 合并交骨架，`styles.root` 与原生 `style` 合并作用于字段根。
2. Trigger：整串换 `buttonVariants.outline` 成品常量，不再 `cn` 追加 `shrink-0`（抗缩由 root 承担）。文案（`triggerLabel`）：`shrink-0 whitespace-nowrap text-left`——**不得挂 `flex-1` / `truncate`**；不加触控外距伪元素。禁用整串换 `buttonVariants.disabled` 并覆盖 triggerLabel。
3. 面板（`panel`）：`dialogPartClasses.content` + `flex h-[min(24rem,calc(100dvh_-_3rem))] flex-col space-y-1`——宽度与外观继承 Dialog 内容卡（`max-w-[min(28rem,calc(100%_-_--spacing(8)))]`、`rounded-lg`、`p-4`、`shadow-elevated`），不自定宽度；**高度固定**（dvh 基准），hint / 列表不改变面板高；骨架渲染为受控 Dialog，皮肤向 headless 注入 Dialog root / stage 类（`dialogClassNames`）。
4. 输入条（`bar`）：`min-h-field flex-wrap gap-1 rounded-md px-2`——**不带背景色**，不设纵向内距；搜索图标前缀（`prefix`）`flex min-h-[var(--height-field)] min-w-[var(--height-field)] shrink-0 items-center justify-center -ml-2`（正方体，边长 `--height-field`，负边距出血盖住 bar 内距）；禁用整串 `bg-disabled text-disabled-fg cursor-not-allowed shadow-frame`。bar 内容只有搜索图标前缀、虚线草稿 chip、输入框、确认 / 放弃钮与后缀清空钮。
5. 条件行移除钮（`chipRemove`）：`size-control shrink-0` 的 `Button` text 变体纯图标钮（`X`，可访问名带 `texts.removeLabel`）——条件行本体由骨架渲染为 `option` / `optionLabel` 普通列表行（无 chip 外观、无 hover 下划线），皮肤不提供 chip / chipLabel 槽。
6. 草稿 chip（`draft`）：`inline-flex h-[calc(var(--height-field)-0.5rem)] max-w-full min-w-0 shrink-0 truncate whitespace-nowrap` + `border-dashed px-2`，紧贴输入框之前；禁用整串替换。
7. 行内输入框（`input`）：`min-w-16 flex-[1_1_--spacing(32)] border-0 bg-transparent outline-none`，占位 `placeholder:text-inherit`；禁用挂 `pointer-events-none`（原生 `disabled` 保留）。
8. 草稿控制钮：提交钮（`submit`，`Check`）与放弃钮（`cancel`，`X`）均为 `buttonTextFieldClasses` + `buttonTextIconFaceClasses` 的控件高方形图标钮（`size-control shrink-0`，禁止 primary，`pure-icon` 类直挂；无 hover，照 field.md 第 3 条）；清空钮（`clear`）是 group 容器后缀段：`min-h/min-w: var(--height-field)` 控件高正方、`-mr-2` 出血、`RotateCcw` 图标，透明融入面板，禁用挂 `pointer-events-none`，同样无 hover。
9. 提示行（`footer` / `hint` / `hintKeys` / `hintKey`）：面板最下方单独一行——footer 本文件内联：`flex flex-wrap gap-x-3 pb-0 pt-1` 叠 `min-w-0 flex-wrap justify-between gap-y-1` + 顶部发丝分隔线、触屏与窄屏隐藏；`hint` 槽行串叠 `min-w-0 flex-wrap justify-end gap-y-1`；`hintKeys` `shrink-0`；左侧固定 ↑↓ 键帽（`aria-hidden`），右侧动态提示随阶段变化；键帽取本文件内联 `kbd bg-muted text-muted-fg`（`kbd` 形体引共享工具类）；禁用不单独换装。
10. 列表区（`list`，条件列表与候选列表共用同一槽，骨架常驻渲染）：`min-h-0 flex-1 min-w-0 overflow-y-auto p-1`——不带背景色、无自身圆角，`flex-1` 占满剩余空间；选项行（`option`）：`flex min-h-control cursor-pointer select-none items-center gap-x-2 px-3 py-1.5 text-sm text-foreground` + 共享 `listBoxOptionActiveClasses`（`data-highlighted="true"` 一条道，`accent` 底 + 配对前景，**无下划线**）；`optionLabel` `flex-1 truncate`、`optionDetail` `text-xs text-inherit`；候选 `onMouseDown` preventDefault 防失焦。
11. 状态与错误：`status` `min-h-5 px-2 text-sm text-foreground`（sr-only 播报由骨架承担）；`error` `text-destructive-independent`；禁用整串替换。
12. `disabled` 组级禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：`filterComboboxDisabledClasses` 以 `mergeSlots` 完整替换 trigger / bar / draft / input / submit / cancel / clear / status / error 禁用类串——保留布局结构、移除 hover/focus/active、显式禁用色 + `cursor-not-allowed`；trigger 禁用串同样覆盖 triggerLabel。
13. 面板与面板内默认组件一律 `background`：面板沿用 Dialog 的 background 底；输入条与列表区透明融进面板，不铺 `muted`；草稿 chip 自带 `muted` 面配 `muted-fg`，清空钮透明融入面板。
14. 组合导出 `filterComboboxClasses`；专属令牌：无。