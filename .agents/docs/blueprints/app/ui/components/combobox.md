# Combobox 骨架（app/ui/components/combobox.tsx）

做什么：输入联想选择器，本地静态过滤或远程分页搜索；同文件住 `ComboboxField` 字段底座（输入框 + 浮层面板的单值组合框底座）。

## 组合

- [field](./field.md) — 使用其 `Field`
- [floating-position](../utils/floating-position.md) — 使用其 `useFloatingPosition`、`useMergedPanelRef`
- [listbox](./listbox.md) — 使用其 `ListBox`、`ListBoxClassNames` 与 `useListBoxNavigation`（状态内核的键盘接线）
- [use-floating-panel](../utils/use-floating-panel.md) — 使用其 `useFloatingPanel`
- [use-remote-pagination](../utils/use-remote-pagination.md) — 使用其 `useRemotePagination`

## 步骤

### 行为 / 状态

- 数据源二选一：`options`（本地）或 `fetcher`（远程）；未传 fetcher 用返回空的 noopFetcher。
- 本地过滤：option 与 keyword 均去空白 + 小写归一化后 `includes`，空关键字返回全部。
- `disabled` 透传 `ComboboxField`（输入框原生禁用、根 `data-disabled` / `aria-disabled`、open 强制关闭且 JS 拒绝打开，不挂 inert）；皮肤完整替换字段组与输入框正常类串，保留布局并显式禁用色与 `cursor-not-allowed`。
- 远程：`useRemotePagination` 按 `{ page, size, keyword }` 拉 `{ list, total }`；挂载且有 fetcher 先 `search("")` 拉首屏；ListBox 滚到底且 `hasMore && !loading` 时 `loadMore()`。
- 默认 `pageSize=20`、`debounceMs=300`。
- 值受控（`value` + `onValueChange`）或 `defaultValue`（默认 ""）；`commit` 统一写值、触发 `onValueChange` + `onCommit`、关面板并 `reset()`。
- 输入法保护：导出共享内核 `useCompositionGuard`（`composingRef` / `latestRef` / `handleCompositionStart` / `handleCompositionEnd`，结束回调经 ref 每次渲染刷新）——组合输入期间只更新内部值，不触发 `onValueChange` 与搜索，结束后用最终文本补偿触发；原生 `onCompositionStart/End` 透传（Command 同款复用）。
- 键盘导航与高亮由本文件状态内核 `useCombobox` 自答（非通用 hook，不建独立 utils；Command 跨文件复用）；面板关闭即 `reset()`。
- 指针接管高亮：ListBox 把同一个 `highlightIndex` 挪到指针行（值相同不写、禁用行不接管），本组件不传 `onItemMouseMove`；键盘与指针不会各亮一行，皮肤只写 `data-[highlighted=true]` 一条颜色道。
- 消费方 `onKeyDown` 先行、`preventDefault` 则跳过列表键（`ComboboxField` 同款链式）。
- 组合 `ComboboxField` + `ListBox`：`ComboboxField` 管开关与输入框，容器即字段组；`label` 直通 `ComboboxField`，缺省无图标——聚焦即弹候选；`invalid` 映射 `aria-invalid`。
- `empty` 缺省：fetcher 加载中 "Loading..."，否则 "No data"。
- ListBox 的 `getKey` 为 `${item}-${index}`；`classNames.item` 优先于 `classNames.list.item`。
- 面板 ListBox 下方固定键盘提示 footer（`aria-hidden`）：键帽 `↑` `↓` 配 "Move"、`↵` "Select"、`esc` "Close"，键帽节点发 `data-hint-key`；外观归皮肤 `footer` / `hint` / `hintKey` 槽。
- 槽位：`classNames: panel / item / input / trailing / label / leading / list / footer / hint / hintKey`（panel 映射 `ComboboxField` 的 popover，label / leading / trailing 映射其标签与前后缀包装）、`styles: panel / item`；`leading` 为内容槽，缺省不渲染。

### ComboboxField（同文件字段底座）

- 输入框 + 浮层的选择器基座，值 / 开关双模；导出 `ComboboxRoot`（`div`，写 `data-anchor-name`）、`ComboboxInput`（`input role="combobox"`，`id` 缺省 `useId`，`aria-expanded` 缺省 `false`）、`ComboboxContent`（`div popover="manual" tabIndex=-1 role="dialog"`，锚定 bottom / center / gap 4）、`ComboboxField`；类型 `ComboboxFieldProps` / `ComboboxRootProps` / `ComboboxInputProps` / `ComboboxContentProps` / `ComboboxFieldClassNames` / `ComboboxFieldStyles`。
- 外壳即 headless `Field`：根 `<div>` 由 Field 渲染并承载 `data-anchor-name`，`label` 走 Field `label`，`filled` 由 `value.length > 0` 派生，`invalid` 由 `aria-invalid`（布尔或 `"true"`）映射。
- `leading` 进 Field `prefix`：有前缀时浮动标签恒浮起（要空态文案落值线则不得给前缀）；`trailing` 进 `Field.suffix`。
- `label` 为字符串时同步写输入框 `aria-label`；不透传 placeholder 作空态。
- 浮层宽度：`ComboboxContent.matchWidth` / `ComboboxField.matchPanelWidth` 默认 `true`，仅此时写 `data-float-match-width="true"`，由 `useFloatingPosition` 锁成锚点宽；传 `false` 时面板由 `classNames.popover` 定宽（自有尺寸面板必须传 `false`）。
- 组合：`anchorName` 由 `useId` 清洗为 `--combobox-{uid}`；根带 `data-open`；`value` / `open` 双模；`disabled` 组级禁用（输入框原生禁用、根 `data-disabled` / `aria-disabled`、open 强制 `false` 且 `handleOpenChange` 拒绝置真），不挂 inert。
- 输入框：`aria-expanded={open}` 恒为布尔、`aria-controls` 指向面板 id、有 trailing 带 `data-trailing`；点击先走外部 `onClick`，未被 `preventDefault` 才切开关；键盘先走外部 `onKeyDown`，Escape 关闭、关闭态 ArrowDown 打开；非受控写内部值，始终 `onValueChange`。
- 面板：Escape 拦截默认并关闭；`useFloatingPanel` 以 `restoreFocus` 恢复焦点并处理外部点击，`useFloatingPosition` 随滚动 / 尺寸重定位；`panelRef` 可外传。
- 槽位：`classNames.label/input/leading/trailing/popover`；`styles.input/leading/trailing/popover`（根 `className` / `style` 直通）。