# Cascader 骨架（app/ui/components/cascader.tsx）

做什么：面包屑触发 + 多级面板下钻的级联选择器。

## 组合

- [field](./field.md) — 使用其 `Field`
- [form-field](./form-field.md) — 使用其 `FormField`、`FieldClassNames`、`FieldValidateResult`
- [listbox](./listbox.md) — 使用其 `ListBox`、`stepListBoxIndex`、`ListBoxClassNames`
- [popover](./popover.md) — 使用其 `PopoverContent`

## 步骤

### 行为 / 状态

- 数据模型 `CascaderNode`（`value`/`label`/`children`），`tree` 为根级数组；**不提供 `placeholder`**（用户定 2026-12-12：字段与 placeholder 冲突，空态文案由 `label` 承担，与其他字段控件同律），path 为空时渲染一枚空文本触发钮（仍是焦点落点与第 0 层面板的开关，`label` 为字符串时带 `aria-label`）
- 状态：`openLevel`（当前展开层级，`null` 全关）、`path`（下钻节点路径）、`selected`（末级选中节点）、`highlights`（`Record<number, number | null>`，以层级为键的高亮索引，用户定 2026-12-12）
- 字段机制（用户定 2026-12-12）：字段框为 headless `Field`（依赖 ./field），`label` / `description` / `validate` / `validateTrigger` / `fieldClassNames` / `name` 与 Select 同签名——`description` 或 `validate` 存在时外包 `FormField`（render-prop 注入 `id` / `describedBy` / `invalid` / `labeled`），否则直接 `Field`；`Field` 拿 `data-anchor-name` / `data-disabled` / `aria-disabled` / `data-invalid`，`focused = openLevel !== null || path.length > 0`、`filled = path.length > 0`（决定浮动标签上下），`classNames.root` 与 `className` 即字段框类串；`name` 时渲染隐藏 input（值为末级 `selected.value`）并在值变化时派 `change` 供字段机制重验。**聚焦样式只归 Field**，骨架不画任何环；面板仍是字段框的兄弟节点，不参与字段布局
- 高亮单源：各级 `ListBox` 受控（`highlightIndex={highlightAt(level, items.length)}` + `onHighlightChange` 写回 `highlights[level]`），指针接管由 ListBox 内核完成、结果也落这一份；`highlightAt` 对越界索引返回 `null`（换树后旧索引作废）
- `levels = [tree, ...path 各节点 children]`，每级渲染一个 `PopoverContent`（依赖 ./popover）内嵌 `ListBox`（依赖 ./listbox）：`getKey` 用 `node.value`、`onSelect` 走 `handleSelect`、`classNames.list` 透传
- **触发钮是焦点主**（用户定 2026-12-12）：各级 `PopoverContent` 传 `autofocus={false} restoreFocus`，面板不抢焦点，焦点落点与焦点环都归字段框（`has-[:focus-visible]` 车道，见 ui/skins/cascader.md 第 1a 条）
- 焦点归属：面板 `L` 挂在面包屑 `L-1` 上（`L = 0` 时挂空态触发钮，`path` 空时按钮索引 0）。`requestFocus(crumb)` 写 `pendingFocus` ref，由无依赖 `useEffect` 在 `requestAnimationFrame` 内落到下一帧再打——一次交互可能拆成多个提交（面板开合与面包屑重挂不总在同一提交里），当帧就取 ref 会落在已卸载的旧触发钮上，焦点掉到 body（实测 bug）；落点从目标索引向下探到第一个 `isConnected` 的面包屑。触发钮 ref 回调写 `if (el)` 守卫，卸载时的 `null` 不回写数组，避免新节点被旧卸载覆盖
- 焦点落点表：点/选分支 → 新面包屑（`handleSelect` 传 `level`）；选叶子 → 已选面包屑（同 `level`，此时它渲染在索引 `path.length`）；重选本级（`openAt(level)`，含点面包屑、↑↓ 开面板、↵ 开面板）→ 上一枚面包屑（`level - 1`，本级按钮随截断卸载）；`←` 退级 / 面板 Esc → 上一级的面包屑
- `handleSelect(node, level)`：按**面板层级**定位，不按 `path` 当前长度——有 `children`（非空数组）则 `path = path.slice(0, level) + [node]`、`openLevel = level + 1`；叶子（含 `children: []`）则 `path = path.slice(0, level)`、置 `selected` 并关闭面板。`path` 长度恒等于所选层级 + 1，反复 ← / → 回上层再重选不会把 `path` 叠过树的深度上限（用户定 2026-12-12 修 bug：原按 `path.length` 追加，← 保留深层节点后 → 会在更深下标再叠一级，可无限超深）
- `handleTriggerClick(i)`：`disabled` 时直接返回；否则 `path` 截断到 `i`、清空 `selected`、toggle `openLevel`（再点同层关闭）、焦点交上一枚面包屑；`selected` 节点也可点击（索引 `path.length`）回到该级
- `disabled` 组级禁用：根输出 `data-disabled` / `aria-disabled`，不挂 inert；全部触发钮原生禁用，handleTriggerClick 与 handleSelect 由 JS 阻断，panel 仅 `!disabled && openLevel === level` 时展开
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：皮肤用 `mergeSlots` 完整替换 root/trigger 正常类串，保留面包屑布局并显式禁用色与 `cursor-not-allowed`
- 面包屑：`inline-grid`，`gridTemplateColumns: repeat(cols, minmax(64px, 1fr))`，cols = max(1, path.length + (selected ? 1 : 0))——初始态 1 列全宽，选中后按路径级数动态增列，每列最小 64px；`path` 节点间插 `ChevronRight`（`aria-hidden`）分隔；每个触发钮带 `aria-expanded={openLevel === i}`，选中节点触发钮加 `aria-current="step"`；空态那枚触发钮无文本（空态文案归 label）
- 面板 `onOpenChange(false)` 时统一 `setOpenLevel(null)`
- 锚点：`React.useId` 清洗为 `--cascader-{uid}-root`，根 div 输出 `data-anchor-name`，各级 `PopoverContent` 以 `anchorName` 关联
- 导出 `CascaderTrigger`：纯透传 `<button>`，转发 `ref`（供面板关闭后归还焦点）
- 键盘（用户定 2026-12-12 收敛：焦点在触发钮，与 Combobox / Select 同一套）：每枚面包屑驱动「它下面那层面板」——`index + 1` 已展开就操作 `index + 1`（选完分支焦点落在新面包屑，再按 ↓ 直接在这一级走），否则操作 `index`（重选本级）。`↑` / `↓` 打开该面板并把高亮落到末 / 首项、已展开则环绕移高亮（步进规则复用 ListBox 内核 `stepListBoxIndex`，不另写一份）；`↵` / `Space` 有高亮时选中该行、无高亮则开合面板（`preventDefault` 防 Enter 误提交表单）；`→` 进下级或提交叶子；`←` 退一级并**放弃本级已选**（`path` 截到上一级、清 `selected`，面包屑与打开的面板恒同一深度）；`Esc` 关面板；`Tab` 关面板并放行焦点；`disabled` 时键盘整体失效（JS 守卫阻断）
- 面板级 `onKeyDown` 只覆盖「焦点被 Tab 进面板」的情形（面板不抢焦点）：`↑↓` 移高亮与 `↵` / `Space` 选中仍由内嵌 ListBox 自答，`→` 同 Enter（进下级或提交叶子）、`←` 回上一级并放弃本级已选、`Esc` 关闭并归还焦点到触发钮
- 面板底部渲染固定键盘提示 footer（aria-hidden 装饰行，语义由真实键行为自答）：键帽 `↑` `↓` 配 "Move"、`↵` 配 "Select"、`←` 配 "Back"、`esc` 配 "Close"（缺省英文文案，Command footer 同款惯例），键帽节点发 `data-hint-key`；外观由皮肤 `footer` / `hint` / `hintKey` 槽着装（提示串由皮肤自答，用户定 2026-12-14）
- classNames 槽位：root/breadcrumb/trigger/chevron/menu/option/list/footer/hint/hintKey；styles：root/trigger/menu；其余 props 透传根 div
- 图标通道：`chevronNode` 覆盖全部三处 chevron（面包屑分隔、选中节点前分隔、行展开箭头；缺省 `ChevronRight`，契约见 ui/components.md）
