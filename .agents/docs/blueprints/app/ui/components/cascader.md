# Cascader 骨架（app/ui/components/cascader.tsx）

做什么：面包屑触发 + 多级面板下钻的级联选择器。

## 组合

- [field](./field.md) — 使用其 `Field`
- [field](./field.md) — 使用其 `FieldShell`、`useFieldIds`、`FieldClassNames`
- [listbox](./listbox.md) — 使用其 `ListBox`、`stepListBoxIndex`、`ListBoxClassNames`
- [popover](./popover.md) — 使用其 `PopoverContent`

## 步骤

### 行为 / 状态

- 数据模型 `CascaderNode`（`value` / `label` / `children`），`tree` 为根级数组；不提供 `placeholder`（空态文案归 `label`），`path` 为空时渲染一枚空文本触发钮（仍是焦点落点与第 0 层面板开关，`label` 为字符串时带 `aria-label`）。
- 状态：`openLevel`（当前展开层级，`null` 全关）、`path`（下钻节点路径）、`selected`（末级选中节点）、`highlights`（`Record<number, number | null>`，层级 → 高亮索引）。
- 字段 props：`label` / `description` 归控件，`invalid` / `error` 是校验结果，由 `FormField` 经 `{...field}` 注入（普通 props，不 import 表单）；`id` 由 `useFieldIds` 算——label `htmlFor`、控件 `id`、`aria-describedby`（error → alertId，description → hintId）同一根；`fieldClassNames` 覆盖壳槽位。
- 高亮单源：各级 `ListBox` 受控（`highlightIndex={highlightAt(level, items.length)}` + `onHighlightChange` 写回 `highlights[level]`）；指针接管由 ListBox 内核完成并落同一份；`highlightAt` 越界返回 `null`（换树旧索引作废）。
- `levels = [tree, ...path 各节点 children]`，每级渲染 `PopoverContent` 内嵌 `ListBox`：`getKey` 用 `node.value`、`onSelect` 走 `handleSelect`、`classNames.list` 透传。
- 触发钮是焦点主：各级 `PopoverContent` 传 `autofocus={false}` + `restoreFocus`，焦点与焦点环归字段框（`has-[:focus-visible]` 车道，见 `skins/cascader.md` 第 1a 条）。
- 焦点归属：面板 `L` 挂在面包屑 `L-1` 上（`L = 0` 挂空态触发钮）。`requestFocus(crumb)` 写 `pendingFocus` ref，由无依赖 `useEffect` 在 `requestAnimationFrame` 内下一帧再打（一次交互拆多个提交，当帧会落到已卸载旧钮）；落点从目标索引向下探到第一个 `isConnected` 的面包屑；触发钮 ref 回调写 `if (el)` 守卫，卸载 `null` 不回写数组。
- 焦点落点：点 / 选分支 → 新面包屑（`handleSelect` 的 `level`）；选叶子 → 已选面包屑（同 `level`，渲染在索引 `path.length`）；重选本级（`openAt(level)`）→ 上一枚面包屑（`level - 1`）；`←` 退级 / 面板 Esc → 上一级面包屑。
- `handleSelect(node, level)`：按面板层级定位——有 `children`（非空）则 `path = path.slice(0, level) + [node]`、`openLevel = level + 1`；叶子（含 `children: []`）则 `path = path.slice(0, level)`、置 `selected` 并关闭。`path` 长度恒等于所选层级 + 1。
- `handleTriggerClick(i)`：`disabled` 直接返回；否则 `path` 截断到 `i`、清空 `selected`、toggle `openLevel`（再点同层关闭）、焦点交上一枚面包屑；`selected` 节点（索引 `path.length`）可点击回到该级。
- `disabled` 组级禁用：根输出 `data-disabled` / `aria-disabled`，不挂 inert；全部触发钮原生禁用，`handleTriggerClick` / `handleSelect` 由 JS 阻断，panel 仅 `!disabled && openLevel === level` 展开；皮肤用 `mergeSlots` 完整替换 root / trigger 正常类串，保留布局并显式禁用色与 `cursor-not-allowed`。
- 面包屑：`inline-grid`，`gridTemplateColumns: repeat(cols, minmax(64px, 1fr))`，`cols = max(1, path.length + (selected ? 1 : 0))`；`path` 节点间插 `ChevronRight`（`aria-hidden`）；触发钮带 `aria-expanded={openLevel === i}`，选中节点加 `aria-current="step"`；空态触发钮无文本。
- 面板 `onOpenChange(false)` 统一 `setOpenLevel(null)`；锚点：`useId` 清洗为 `--cascader-{uid}-root`，根 div 输出 `data-anchor-name`，各级 `PopoverContent` 以 `anchorName` 关联。
- 导出 `CascaderTrigger`：纯透传 `<button>`，转发 `ref`。
- 键盘（焦点在触发钮）：每枚面包屑驱动「它下面那层面板」——`index + 1` 已展开就操作 `index + 1`，否则操作 `index`。`↑` / `↓` 打开该面板并把高亮落到末 / 首项、已展开则环绕移高亮（复用 `stepListBoxIndex`）；`↵` / `Space` 有高亮选中该行、无高亮开合面板（`preventDefault`）；`→` 进下级或提交叶子；`←` 退一级并放弃本级已选（`path` 截到上一级、清 `selected`）；`Esc` 关面板；`Tab` 关面板并放行；`disabled` 整体失效。
- 面板级 `onKeyDown` 只覆盖焦点被 Tab 进面板：`↑↓` 移高亮与 `↵` / `Space` 选中由 ListBox 自答，`→` 同 Enter、`←` 回上一级并放弃本级已选、`Esc` 关闭并归还焦点到触发钮。
- 面板底部固定键盘提示 footer（`aria-hidden`）：键帽 `↑` `↓` 配 "Move"、`↵` "Select"、`←` "Back"、`esc` "Close"（缺省英文），键帽节点发 `data-hint-key`；外观归皮肤 `footer` / `hint` / `hintKey` 槽（提示串由皮肤自答）。
- 槽位：`classNames` root / breadcrumb / trigger / chevron / menu / option / list / footer / hint / hintKey；`styles` root / trigger / menu；其余 props 透传根 div。
- 图标通道：`chevronNode` 覆盖三处 chevron（面包屑分隔、选中节点前分隔、行展开箭头；缺省 `ChevronRight`，契约见 `ui/components.md`）。