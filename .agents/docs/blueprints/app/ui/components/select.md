# Select 骨架（app/ui/components/select.tsx）

做什么：单值下拉选择：button 触发、listbox 面板、分组与键盘高亮；标签唯一形态为 Field 内 absolute 浮层，空态文案只由 `label` 承担（不接受 `placeholder`，用户定 2026-12-09）。

## 组合

- [field](./field.md) — 使用其 `Field`
- [floating-position](../utils/floating-position.md) — 使用其 `useFloatingPosition`
- [field](./field.md) — 使用其 `FieldShell`、`useFieldIds`、`FieldClassNames`
- [use-floating-panel](../utils/use-floating-panel.md) — 使用其 `useFloatingPanel`

## 步骤

### 行为 / 状态

- 导出 `Select` 与类型 `SelectOption`（label/value/`disabled`）、`SelectOptionGroup`（group/options）、`SelectClassNames`、`SelectProps`；`value` 受控或 `defaultValue=""`，`open` 受控或内部初值 false，`onValueChange`/`onOpenChange` 始终回调
- `options` 拍平为 `flat`；触发钮文本取 `flat` 中匹配 `value` 的 label，缺失时值区留空（`<span className={classNames.value} data-empty>` 由皮肤隐去），空态文案由沉底标签承担；`name` 存在时额外渲染同名 hidden input，值变化时于隐藏域派发 `change`（供 Field 重验）
- 标签形态：`label` 传入时交给 `Field.label`（浮层，DOM 在触发 button 之前），悬浮由 Field 的 `data-float` 统一判定；`label` 为字符串时兼作触发钮与面板的可访问名，非字符串 `label` 时回退 `props["aria-label"]`（不随 Field 浮层重复播报）
- 字段 props（用户定 2026-12-15）：`label` / `description` 是控件自己的，`invalid` / `error` 是校验结果，由调用方 `FormField` 经 `{...field}` 注入（普通 props，控件不 import 表单）；`id` 由 `useFieldIds` 算，label 的 `htmlFor`、控件 `id`、`aria-describedby`（有 error 指 alertId、有 description 指 hintId）同一根；`fieldClassNames` 覆盖壳槽位
- 触发钮：`type=button`、`role="combobox"`（select-only 模式）、`disabled`、`aria-haspopup="listbox"`（可被 props 覆盖）、`aria-expanded`、`aria-controls` 指向面板、`aria-activedescendant` 指向高亮选项 id、`data-open`、`data-anchor-name="--select-{uid}"`；尾部 chevron 交 `Field.suffix` 容器（容器类由 `classNames.suffix` 提供，皮肤贴 pointer-events-none 覆层盒——点击穿透到触发钮，combobox trailing 同款，用户定 2026-12-10），`ChevronDown` 带 `aria-hidden` 与 `data-open`
- 键盘（disabled 时整体失效）：ArrowDown/ArrowUp 关闭时开面板，开启时在 `flat` 内循环移高亮；Enter/Space 有高亮则提交否则开关；Escape 关闭；Home/End 到首/尾；Tab 关闭但不拦截
- 指针接管高亮（用户定 2026-12-11，高亮单源）：选项 `onMouseMove` 把同一个 `highlightIndex` 挪到指针所在行，值相同不写；整体禁用或该选项禁用时不接管（高亮可留在别处，Enter 空转照旧）。`data-highlighted` / `aria-activedescendant` 只有这一个来源，键盘与指针不会各亮一行；皮肤因此只写 `data-[highlighted=true]` 一条颜色道（skins/select.md 第 6 条）
- `commit`：非受控写值、`onValueChange`、焦点回触发钮、关闭面板；禁用项（整组或选项自身）阻断；高亮变化时把 `[data-highlighted="true"]` 滚入视野（block: nearest）
- 面板：外层 `popover="manual"` 浮层（`tabIndex=-1`，锚定属性 `data-float-*` bottom/gap 4、对齐取 `align` prop，`matchTriggerWidth`（缺省 true）为 true 时发 `data-float-match-width="true"` 锁触发器宽，为 false 时不发、面板随内容宽（`DropdownSelect` 用）；`matchMinWidth` prop 与 `data-float-match-min-width` 通道撤销，非锚定面板的下限由皮肤固定档 `min-w-40` 承担，见 skins/select.md 第 4 条；`classNames.panel` / `styles.panel` 落外层）内分两段：上方滚动区 `role="listbox"`、`id` 为 `--select-{uid}-panel`（触发钮 `aria-controls` 指向它）、`aria-label` 取字符串 `label`（无则 undefined）、`classNames.list` 着装，选项与空态（`classNames.empty` 的 "No options available"）都在其中；下方固定 footer 提示行（`data-hint-footer` / `aria-hidden` / `classNames.footer`）不随列表滚动
- 选项：`role="option"` + 稳定 id（`--select-{uid}-{index}`）、`aria-selected`、`data-highlighted`/`data-selected`；禁用（整组 `disabled` 或选项自身 `disabled`，用户定 2026-12-10 补选项级）输出 `aria-disabled` / `data-disabled`、不绑定点击与指针接管、`commit` 阻断（键盘提交同样无效，高亮可落但 Enter 空转）；分组包裹层 `role="presentation"`，组标题取 `classNames.label`
- 开关与外部点击：`useFloatingPanel`（anchorRef 为触发钮）在面板外 mousedown 时关闭；`useFloatingPosition` 随滚动/尺寸重定位
- 打开时高亮停在当前选中项，否则首项；无选项时为 null；关闭时清空
- 键盘提示走面板底部固定 footer（用户定 2026-12-16：提示回面板底下，不随列表滚动，可换行）：提示不进滚动区、不用 tooltip 浮泡；`data-hint-footer` 行（`aria-hidden` 装饰行，语义由真实键行为自答）内三组 `data-hint` 行：键帽 `↑` `↓` 配 "Move"、`↵` 配 "Select"、`esc` 配 "Close"（缺省英文文案，Command footer 同款惯例），键帽节点发 `data-hint-key`；外观由皮肤 `footer` / `hint` / `hintKey` 槽着装（提示串由皮肤自答，用户定 2026-12-14）；窄宽时 footer 换行，增高只压缩上方列表视口
- 槽位：`classNames: panel/list/footer/label/option/value/chevron/empty/suffix/field/hint/hintKey`；`styles.panel`；`label` 指面板组眉，`list` 指内部滚动列表区，`footer` 指底部键盘提示行，`suffix` 是 Field 后缀容器（chevron 的覆层命中盒，皮肤贴穿透类），`chevron` 指图标本身
- 图标通道：`chevronNode` 覆盖触发钮尾部 chevron（缺省 `ChevronDown`，契约见 ui/components.md）；窄格不放宽本通道——值要读全又容不下后缀时改走 `DropdownSelect`（skins/select.md 第 12 条）
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：`open = !disabled && openState`，trigger 原生 disabled，setOpen、commit 与键盘处理均由 JS 阻断；皮肤按有无 label 完整替换 trigger 正常类串并显式禁用色与 `cursor-not-allowed`
