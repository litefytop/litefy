# Tabs 骨架（app/ui/components/tabs.tsx）

做什么：标签页，支持横向滚动、纵向排布、常驻更多菜单与 roving 焦点。

## 组合

- [cn](../utils/cn.md) — 使用其 `resolveSlotClassName`、`SlotClassName`

## 步骤

### 行为 / 状态

- 导出 `TabsList` / `TabsTrigger` / `TabsContent` / 组合 `Tabs`；`Tabs` 收 `options[{ value, label, content?, disabled? }]`。
- 受控 / 非受控：`value` 存在即受控，否则内部取 `defaultValue ?? options[0]?.value ?? ""`；切换走 `handleValueChange`（非受控同时 setState）并回调 `onValueChange`。
- id 作用域：`uid` 由 `useId` 净化（去非字母数字 / 下划线 / 连字符）后拼成 `tabs-<uid>-trigger-<value>` 与 `tabs-<uid>-panel-<value>`。
- `TabsTrigger`：`role="tab"` + `aria-selected` + `aria-controls` 指向 panel + `data-value` + `data-state`（active / inactive），内联 `flexShrink: 0`；disabled 时点击与 Enter / Space 都不切换。
- 键盘手动激活：ArrowRight（纵向追加 ArrowDown）、ArrowLeft（纵向追加 ArrowUp）在 `[role="tablist"]` 内非 disabled tab 间循环移焦，Home / End 到首尾，Enter / Space 选中当前焦点项；焦点移动不改选中值。
- `TabsList` 横向：外层 div 内为 prev / next 滚动钮（`data-direction`、`aria-label` 取 `prevLabel` / `nextLabel`，缺省 "Scroll tabs left" / "Scroll tabs right"）与 `role="tablist"` 滚动容器；禁用态由 3px 阈值的 `scrollLeft` / `scrollWidth` 边界推导，点击滚动 `0.8 × clientWidth`。
- 溢出探测：`ResizeObserver` + scroll 监听更新 `{ overflow, start, end }`，overflow 时根加 `data-overflow="true"`；`activeValue` 变化时把 `[data-state="active"]` 以 `inline: "nearest"` 语义滚入视野——直接调滚动容器自身 `scrollLeft`（rect 相对差值，不用 `scrollIntoView`），纵向祖先不动；纵向不渲染滚动钮，根自身即 `role="tablist"`。
- `TabsContent`：非激活且 `unmountOnHide`（默认 true）返回 null；否则 `role="tabpanel"` + `aria-labelledby` + `hidden`，非激活再叠内联 `display: none`。
- 方向只由 prop 决定：`role="tablist"` 发 `aria-orientation`；方向外观由皮肤按 orientation prop 选串解析，骨架不发方向标记。
- 槽位：`classNames: root / list / scroll / scroller / trigger / content`；皮肤合并 `className` 与 `classNames.root` 后骨架透传根类；`panelClassName` 与 `classNames.content` 拼到每个 tabpanel。
- `classNames.trigger/scroll` 为 `SlotClassName`，trigger 按 option disabled、scroll 按左右边界 disabled 解析；`mergeStateSlots` 规则同全库。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：tab 与滚动钮原生 disabled；皮肤按 line / button / card 三形态与 disabled 完整替换 trigger / scroll 正常类串，移除 hover / active 并显式禁用色与 `cursor-not-allowed`。