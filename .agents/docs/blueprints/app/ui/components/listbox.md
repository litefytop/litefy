# ListBox 骨架（app/ui/components/listbox.tsx）

做什么：选择列表骨架——键盘高亮与选择、指针接管高亮、可选分组头、滚动到底回调、面板虚拟滚动；`ListBox` 渲染 `ul`。静态内容排布归 `List`。

## 组合

- [cn](../utils/cn.md) — 使用其 `resolveSlotClassName`、`SlotClassName`

## 步骤

### 导出

- 组件：`ListBox`
- 钩子：`useListBoxNavigation`——全库唯一的键盘高亮状态机；输入框驱动宿主（Combobox、Command、MultiCombobox 经 `useCombobox`）复用。
- 纯函数：`stepListBoxIndex(length, current, delta, isDisabled?)`——环绕步进唯一正本（`current` 为 `null` 落首 / 末可用项，跳过 `isDisabled`）；`useListBoxNavigation` 与自持高亮索引的宿主（Cascader）共用。
- 类型：`ListBoxNavigationProps<T>`、`ListBoxNavigation`、`ListBoxClassNames`、`ListBoxStyles`、`ListBoxProps<T>`

### 行为 / 状态

- 虚拟滚动（面板场景）：`virtual` 开启，`rowHeight` 默认 45（固定值豁免密度，与皮肤 `listBoxVirtualRowClasses` 的 `h-[45px]` 同步，改行高两处同步）；占位 `paddingTop` / `paddingBottom` + 只渲染可见窗口（`visibleCount` 默认 5，视口 225px）；键盘高亮在窗口外时用像素数学滚进视口（行已在视口内不动，兼容指针高亮）；选项数收缩（过滤/删除）回顶部，增长（触底加载）保持位置；触底 `onScrollBottom` 在滚动数学里判断；滚动位置 clamp 在 hook 渲染期派生（use-virtual-scroll），防过滤后空白帧。
- 结构：viewport `div`（`tabIndex=0`，`role="listbox"`，`aria-activedescendant` 指高亮项 id）> `ul`（`role="presentation"`）> `li`（`role="option"` + 稳定 id，`aria-selected` 同步高亮）；`li` 输出 `data-highlighted`，点击即 `onSelect(item, index)`。
- 禁用行：`isItemDisabled?: (item, index) => boolean`；判定禁用的 `li` 输出 `aria-disabled` / `data-disabled`，不挂 `onClick` / `onMouseMove`，不挂 inert；键盘跳过 disabled 行，Enter / Space 前再检查，`activeDescendant` 永不对应 disabled 行。
- 高亮越界：高亮索引可能来自上一批 `items`，渲染期先按 `0 ≤ index < items.length` 归一为有效高亮索引，无效即按无高亮处理（`aria-activedescendant` 为空、无 `data-highlighted` / `aria-selected`）；不得把 `undefined` 当行传给 `isItemDisabled`；状态回收由宿主在 `rows` 变化后完成。
- 高亮双模：`highlightIndex` 非 `undefined` 即受控；变更始终回调 `onHighlightChange`；`setHighlightIndex` 支持函数式更新；高亮项用 `scrollIntoView({ block: "nearest", behavior: "instant" })` 保持可见。
- 键盘（唯一实现，`useListBoxNavigation`）：ArrowDown / ArrowUp 在过滤 disabled 后的索引中环绕移动，从 `null` 落首 / 末 enabled；Enter / Space 在有 enabled 高亮项时阻止默认并 `onSelect`；`items` 为空直接返回；`handleKeyDown` 收 `KeyboardEvent<HTMLElement>`；空格有歧义的输入场景由宿主转发前放行。
- 指针接管（高亮单源）：行 `onMouseMove` 由骨架把同一 `highlightIndex` 挪到指针行——值相同不写、禁用行不接管；`onItemMouseMove` 退化为观测旁路，宿主不得再自己写 `setHighlightIndex`。
- `pointerHighlight?: boolean`（默认 `true`）：唯一 opt-out——阅读型独立列表传 `false`，指针不挪高亮。
- 滚动：仅在传 `onScrollBottom` 时生效，距底 ≤ 16px 触发。
- 分组：`getGroup` 与 `renderGroupHeader` 同时提供才启用，`groupItems` 按分组名首次出现顺序成组；索引仍用扁平下标，组头不参与高亮。
- 空态：`items` 为空且 `empty !== undefined` 时渲染单个 `li`（`classNames.empty`）。
- key 取 `getKey?.(item, index) ?? index`。
- 槽位：`classNames: viewport / item / groupHeader / root / empty / groups`；`styles: item / groupHeader / root / empty / groups`。
- `classNames.item` 为 `SlotClassName`，用 `resolveSlotClassName` 按 `{ disabled }` 解析；`mergeStateSlots` 规则同全库。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：皮肤逐项完整替换正常行类串，用禁用色与 `cursor-not-allowed` 并移除 hover / active；不用 `pointer-events-none`。