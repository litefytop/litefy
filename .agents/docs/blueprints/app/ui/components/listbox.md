# ListBox 骨架（app/ui/components/listbox.tsx）

做什么：选择列表骨架——键盘高亮与选择、指针接管高亮、可选分组头、滚动到底回调；`ListBox` 渲染 `ul`，`OrderedListBox` 渲染 `ol`。静态内容排布不属于本组件，归 `List`。

## 组合

- [cn](../utils/cn.md) — 使用其 `resolveSlotClassName`、`SlotClassName`

## 步骤

### 导出

- 组件：`ListBox`、`OrderedListBox`
- 钩子：`useListBoxNavigation`——全库唯一的键盘高亮状态机；输入框驱动的宿主（Combobox、Command、MultiCombobox 经 `useCombobox`）复用它，不另写箭头 / 确认逻辑
- 纯函数：`stepListBoxIndex(length, current, delta, isDisabled?)`——环绕步进的唯一正本（`current` 为 `null` 时落到首 / 末个可用项，跳过 `isDisabled` 命中的索引）；`useListBoxNavigation` 与自己持有高亮索引的宿主（Cascader 以触发钮为焦点主）共用，不另写环绕规则
- 类型：`ListBoxNavigationProps<T>`、`ListBoxNavigation`、`ListBoxClassNames`、`ListBoxStyles`、`ListBoxProps<T>`、`OrderedListBoxProps<T>`

### 行为 / 状态

- `ListBox` / `OrderedListBox` 都输出 `data-ordered`（有序才为真）；`OrderedListBox` 不接受 `getGroup` / `renderGroupHeader`，故不分组
- 结构：viewport `div`（`tabIndex=0`，`role="listbox"`，`aria-activedescendant` 指向高亮项 id）> `ul` / `ol`（`role="presentation"`）> `li`（`role="option"` + 稳定 id，`aria-selected` 同步高亮）；`li` 输出 `data-highlighted`，点击即 `onSelect(item, index)`
- 禁用行：`isItemDisabled?: (item, index) => boolean`；判定禁用的 `li` 输出 `aria-disabled` / `data-disabled`，不挂 `onClick` / `onMouseMove`，不挂 inert；键盘移动跳过 disabled 行，Enter/Space 选择前再次检查，`activeDescendant` 永不对应 disabled 行
- 高亮越界（用户定 2026-12-13）：高亮索引可能来自上一批 `items`（结果集变短 / 清空、受控方 state 尚未回收），渲染期先按 `0 ≤ index < items.length` 归一到「有效高亮索引」，无效即按无高亮处理——`aria-activedescendant` 为空、无行输出 `data-highlighted` / `aria-selected`；**不得把 `undefined` 当行传给 `isItemDisabled`**（宿主实现直读行字段，如 Command 的 `item.disabled`），越界读取是渲染期抛错、整棵壳层挂掉的根因。高亮 state 的实际回收仍由宿主在 `rows` 变化后自行完成
- 高亮双模：`highlightIndex` 非 `undefined` 即受控；变更始终回调 `onHighlightChange`；`setHighlightIndex` 支持函数式更新（受控方拿到的仍是 `Dispatch<SetStateAction<number | null>>` 形状）；高亮项用 `scrollIntoView({ block: "nearest", behavior: "instant" })` 保持可见
- 键盘（唯一实现，`useListBoxNavigation`）：ArrowDown / ArrowUp 在过滤 disabled 项后的索引中环绕移动，从 `null` 起落到首 / 末个 enabled 项；Enter / Space 在有 enabled 高亮项时阻止默认并 `onSelect`；`items` 为空直接返回；`handleKeyDown` 收 `KeyboardEvent<HTMLElement>`（输入框宿主可直接挂在 `input` 上），对待空格有歧义的输入场景由宿主在转发前自行放行
- 指针接管（用户定 2026-12-12，高亮单源）：行 `onMouseMove` 由骨架自己把同一个 `highlightIndex` 挪到指针所在行——值相同不写、禁用行不接管；`onItemMouseMove` 退化为观测旁路（照常逐行回调），宿主不得再自己写 `setHighlightIndex`
- `pointerHighlight?: boolean`（默认 `true`）：唯一 opt-out——阅读型独立列表（选中行读品牌字、hover 自出底色）传 `false`，指针不挪高亮，键盘与 hover 各自发声
- 滚动：仅在传 `onScrollBottom` 时生效，距底 ≤16px 触发
- 分组：`getGroup` 与 `renderGroupHeader` 同时提供才启用，`groupItems` 按分组名首次出现顺序成组；索引仍用扁平下标，组头不参与高亮
- 空态：`items` 为空且 `empty !== undefined` 时渲染单个 `li`（`classNames.empty`）
- key 取 `getKey?.(item, index) ?? index`
- 槽位：`classNames: viewport / item / groupHeader / root / empty / groups`；`styles: item / groupHeader / root / empty / groups`
- `classNames.item` 为 `SlotClassName`（string 或 `(state: SlotState) => string | undefined`），用 `resolveSlotClassName` 按 `{ disabled }` 解析；`mergeStateSlots` 对 string/string 静态 `cn`，含 function 时返回状态函数，双方按同一状态求值后 `cn`
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：皮肤逐项完整替换正常行类串，使用禁用色与 `cursor-not-allowed` 并移除 hover/active 类；不使用 `pointer-events-none`
