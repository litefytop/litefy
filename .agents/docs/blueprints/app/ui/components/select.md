# Select 骨架（app/ui/components/select.tsx）

做什么：单值下拉选择：button 触发、listbox 面板、分组与键盘高亮；标签唯一形态为 Field 内 absolute 浮层，空态文案只由 `label` 承担（不接受 `placeholder`）。

## 组合

- [field](./field.md) — 使用其 `Field`
- [floating-position](../utils/floating-position.md) — 使用其 `useFloatingPosition`
- [field](./field.md) — 使用其 `FieldShell`、`useFieldIds`、`FieldClassNames`
- [use-floating-panel](../utils/use-floating-panel.md) — 使用其 `useFloatingPanel`

## 步骤

### 行为 / 状态

- 导出 `Select` 与类型 `SelectOption`（label / value / `disabled`）、`SelectOptionGroup`（group / options）、`SelectClassNames`、`SelectProps`；`value` 受控或 `defaultValue=""`，`open` 受控或内部初值 false，`onValueChange` / `onOpenChange` 始终回调。
- `options` 拍平为 `flat`；触发钮文本取 `flat` 中匹配 `value` 的 label，缺失时值区留空（`<span className={classNames.value} data-empty>` 皮肤隐去）；`name` 存在时渲染同名 hidden input，值变化时于隐藏域派发 `change`（供 Field 重验）。
- 标签：`label` 交 `Field.label`（浮层，DOM 在触发 button 之前），悬浮由 Field `data-float` 判定；`label` 为字符串时兼作触发钮与面板可访问名，非字符串回退 `props["aria-label"]`。
- 字段 props：`label` / `description` 归控件，`invalid` / `error` 由 `FormField` 经 `{...field}` 注入；`id` 由 `useFieldIds` 算——label `htmlFor`、控件 `id`、`aria-describedby`（error → alertId，description → hintId）同一根；`fieldClassNames` 覆盖壳槽位。
- 触发钮：`type=button`、`role="combobox"`（select-only）、`disabled`、`aria-haspopup="listbox"`（可覆盖）、`aria-expanded`、`aria-controls` 指向面板、`aria-activedescendant` 指向高亮项 id、`data-open`、`data-anchor-name="--select-{uid}"`；尾部 chevron 交 `Field.suffix` 容器（`classNames.suffix`，皮肤贴 `pointer-events-none` 覆层盒，点击穿透到触发钮），`ChevronDown` 带 `aria-hidden` 与 `data-open`。
- 键盘（disabled 整体失效）：ArrowDown / ArrowUp 关闭时开面板，开启时在 `flat` 内循环移高亮；Enter / Space 有高亮则提交否则开关；Escape 关闭；Home / End 到首 / 尾；Tab 关闭但不拦截。
- 指针接管高亮（高亮单源）：选项 `onMouseMove` 把同一个 `highlightIndex` 挪到指针行，值相同不写；整体禁用或该选项禁用时不接管。`data-highlighted` / `aria-activedescendant` 只有这一来源；皮肤只写 `data-[highlighted=true]` 一条颜色道。
- `commit`：非受控写值、`onValueChange`、焦点回触发钮、关闭；禁用项（整组或选项）阻断；高亮变化时把 `[data-highlighted="true"]` 滚入视野（block: nearest）。
- 面板：外层 `popover="manual"` 浮层（`tabIndex=-1`，`data-float-*` bottom / gap 4、对齐取 `align`，`matchTriggerWidth` 默认 true 时发 `data-float-match-width="true"` 锁触发器宽，false 时面板随内容宽）；`classNames.panel` / `styles.panel` 落外层。内分两段：上方滚动区 `role="listbox"`（`id` `--select-{uid}-panel`，`aria-controls` 指向它，`aria-label` 取字符串 `label`，`classNames.list` 着装，选项与空态 "No options available" 在其中）；下方固定 footer 提示行（`data-hint-footer` / `aria-hidden` / `classNames.footer`）不随列表滚。
- 选项：`role="option"` + 稳定 id `--select-{uid}-{index}`、`aria-selected`、`data-highlighted` / `data-selected`；禁用（整组或选项自身）输出 `aria-disabled` / `data-disabled`、不绑点击与指针接管、`commit` 阻断（键盘提交无效，高亮可落但 Enter 空转）；分组包裹层 `role="presentation"`，组标题取 `classNames.label`。
- 开关与外部点击：`useFloatingPanel`（anchorRef 为触发钮）在面板外 mousedown 关闭；`useFloatingPosition` 随滚动 / 尺寸重定位。
- 打开时高亮停当前选中项，否则首项；无选项为 null；关闭清空。
- 键盘提示走面板底部固定 footer：`data-hint-footer`（`aria-hidden`）内三组 `data-hint` 行——键帽 `↑` `↓` 配 "Move"、`↵` "Select"、`esc` "Close"，键帽节点发 `data-hint-key`；外观归皮肤 `footer` / `hint` / `hintKey` 槽；窄宽时 footer 换行，增高只压缩列表视口。
- 槽位：`classNames: panel / list / footer / label / option / value / chevron / empty / suffix / field / hint / hintKey`；`styles.panel`；`label` 是面板组眉、`list` 是内部滚动区、`footer` 是底部提示行、`suffix` 是 Field 后缀容器、`chevron` 是图标本身。
- 图标通道：`chevronNode` 覆盖尾部 chevron（缺省 `ChevronDown`，契约见 `ui/components.md`）；窄格不放宽通道——改走 `DropdownSelect`（`skins/select.md` 第 12 条）。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：`open = !disabled && openState`，trigger 原生 disabled，setOpen / commit / 键盘由 JS 阻断；皮肤按有无 label 完整替换 trigger 正常类串并显式禁用色与 `cursor-not-allowed`。