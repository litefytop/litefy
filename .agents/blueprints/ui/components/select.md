# Select 骨架（app/ui/components/select.tsx）

- 职责：单值下拉选择：button 触发、listbox 面板、分组与键盘高亮。

## 行为 / 状态

- 导出 `Select` 与类型 `SelectOption`（label/value）、`SelectOptionGroup`（group/options）；`value` 受控或 `defaultValue=""`，`open` 受控或内部初值 false，`onValueChange`/`onOpenChange` 始终回调
- `options` 拍平为 `flat`；触发钮文本取 `flat` 中匹配 `value` 的 label，缺失则 `placeholder`；`name` 存在时额外渲染同名 hidden input，值变化时于隐藏域派发 `change`（供 Field 重验）
- `label` prop 与 `labelLayout` prop：布局经 `useFieldLabelLayout` 解析（显式 prop > Form Context 容器值 > 回退 `vertical`——用户定 2026-12-01 删除 `cell` 回退，与 input 同一缺省；Form 容器缺省下发 `vertical`）。`cell` 只能显式声明：`labelLayout="cell"` 或皮肤 `data-variant="cell"`（变体即 cell 布局声明，`labelLayout === undefined` 时皮肤下发 `"cell"`，显式 prop 仍最高优先）；布局选型语义（用户定 2026-12-01）：`horizontal` 用于宽度足够、高度受限的场景；`vertical` 用于宽度不足、高度足够的场景；`cell` 同样用于宽度不足且高度受限的场景但比 vertical 更紧凑——字段少用 vertical，字段多又不希望滚动用 cell；`cell` 时标签直渲进触发钮始端（无包装节点，行首整形由皮肤承担，随触发钮内容进入可访问名）；`vertical` / `horizontal` 时标签不进触发钮，改由内部 Field 外置渲染（上方或左侧）；面板 `aria-label` 取 `placeholder`，缺省回退字符串型 `label`
- 字段 props：`description` / `validate` / `validateTrigger` / `fieldClassNames`，组装条件为 `description`、`validate` 任一传入，或 `label` 传入且解析布局非 `cell`（render-prop，触发钮接线 `id` / `aria-describedby` / `aria-invalid`，name 隐藏域已自带）；`cell` 布局组装 Field 时不传 label（标签已在触发钮内）。不传保持纯选择器 DOM。chrome 标签不用于 Select——行内标签由 `label` prop 承担
- 触发钮：`type=button`、`role="combobox"`（select-only 模式）、`disabled`、`aria-haspopup="listbox"`（可被 props 覆盖）、`aria-expanded`、`aria-controls` 指向面板、`aria-activedescendant` 指向高亮选项 id、`data-open`、`data-placeholder-shown`、`data-anchor-name="--select-{uid}"`；尾部 `ChevronDown` 带 `aria-hidden` 与 `data-open`
- 键盘（disabled 时整体失效）：ArrowDown/ArrowUp 关闭时开面板，开启时在 `flat` 内循环移高亮；Enter/Space 有高亮则提交否则开关；Escape 关闭；Home/End 到首/尾；Tab 关闭但不拦截
- `commit`：非受控写值、`onValueChange`、焦点回触发钮、关闭面板；高亮变化时把 `[data-highlighted="true"]` 滚入视野（block: nearest）
- 面板：`popover="manual"`、`tabIndex=-1`、`role="listbox"`、`aria-label=placeholder`，锚定属性 `data-float-*`（bottom/center/gap 4/match-width）；空列表渲染 `classNames.empty` 的 "No options available"
- 选项：`role="option"` + 稳定 id（`--select-{uid}-{index}`）、`aria-selected`、`data-highlighted`/`data-selected`；整组 disabled 时输出 `aria-disabled` / `data-disabled` 且不绑定点击；分组包裹层 `role="presentation"`，组标题取 `classNames.label`
- 开关与外部点击：`useFloatingPanel`（anchorRef 为触发钮）在面板外 mousedown 时关闭；`useFloatingPosition` 随滚动/尺寸重定位
- 打开时高亮停在当前选中项，否则首项；无选项时为 null
- 槽位：`classNames.panel/label/option/value/chevron/empty`；`styles.panel`；`label` 指面板组眉
- 图标通道：`chevronNode` 覆盖触发钮尾部 chevron（缺省 `ChevronDown`，契约见 ui/components.md）
- 禁用遵循 `ui/schemes.md`「皮肤行为契约」第 1 条：`open = !disabled && openState`，trigger 原生 disabled，setOpen、commit 与键盘处理均由 JS 阻断；皮肤按 default/cell 外观完整替换 trigger 正常类串并显式禁用色与 `cursor-not-allowed`
