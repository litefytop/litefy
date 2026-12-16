# Combobox 骨架（app/ui/components/combobox.tsx）

做什么：输入联想选择器，本地静态过滤或远程分页搜索；文件里同时住着 `ComboboxField` 字段底座（输入框 + 浮层面板的单值组合框底座，与 Combobox 共用本模块）。

## 组合

- [field](./field.md) — 使用其 `Field`
- [floating-position](../utils/floating-position.md) — 使用其 `useFloatingPosition`、`useMergedPanelRef`
- [listbox](./listbox.md) — 使用其 `ListBox`、`ListBoxClassNames` 与 `useListBoxNavigation`（状态内核的键盘接线）
- [use-floating-panel](../utils/use-floating-panel.md) — 使用其 `useFloatingPanel`
- [use-remote-pagination](../utils/use-remote-pagination.md) — 使用其 `useRemotePagination`

## 步骤

### 行为 / 状态

- 数据源二选一：`options`（本地）或 `fetcher`（远程）；未传 fetcher 时使用返回空的 noopFetcher
- 本地过滤：option 与 keyword 均做去空白 + 小写归一化后 `includes` 匹配，空关键字返回全部
- `disabled` 经 props 透传 `ComboboxField`（输入框原生禁用、根输出 `data-disabled` / `aria-disabled`、open 强制关闭且 JS 拒绝打开；不挂 inert）；皮肤完整替换字段组与输入框正常类串，保留布局并显式禁用色与 `cursor-not-allowed`
- 远程：`useRemotePagination`（utils/use-remote-pagination）按 `{ page, size, keyword }` 拉取 `{ list, total }`；挂载且有 fetcher 时先 `search("")` 拉首屏；ListBox 滚动到底且 `hasMore && !loading` 时 `loadMore()`
- 默认 `pageSize=20`、`debounceMs=300`
- 值受控（`value` + `onValueChange`）或 `defaultValue`（默认 ""）；`commit` 统一写值、触发 `onValueChange` + `onCommit`、关闭面板并 `reset()`
- 输入法保护：本文件导出共享内核 `useCompositionGuard`（`composingRef` / `latestRef` / `handleCompositionStart` / `handleCompositionEnd`，结束回调经 ref 每次渲染刷新）——组合输入期间仅更新内部值，不触发 `onValueChange` 与搜索；组合结束后用最终文本补偿触发；原生 `onCompositionStart/End` 透传（Command 同款复用，用户定 2026-12-16）
- 键盘导航与高亮由本文件状态内核 `useCombobox` 自答（用户定 2026-12-16：非通用 hook 不建独立 utils 模块，combobox 族键盘内核随归属组件分发，Command 跨文件复用）；面板关闭即 `reset()`
- 指针接管高亮（用户定 2026-12-12：收进骨架）：ListBox 自己把同一个 `highlightIndex` 挪到指针所在行（值相同不写、禁用行不接管），本组件不再传 `onItemMouseMove` 代写；键盘与指针不会各亮一行，皮肤因此只写 `data-[highlighted=true]` 一条颜色道（skins/combobox.md 第 6 条）
- 消费方 `onKeyDown` 先行、`preventDefault` 则跳过列表键（`ComboboxField` 同款链式）
- 组合 `ComboboxField` + `ListBox`：`ComboboxField` 管开关与输入框，容器即字段组；`label` 直通 `ComboboxField`，缺省无图标——聚焦即弹候选面板；`invalid` 映射 `aria-invalid`
- `empty` 缺省文案：fetcher 加载中为 "Loading..."，否则 "No data"
- ListBox 的 `getKey` 为 `${item}-${index}`；`classNames.item` 优先于 `classNames.list.item`
- 面板内 ListBox 下方渲染固定键盘提示 footer（aria-hidden 装饰行，语义由真实键行为自答）：键帽 `↑` `↓` 配 "Move"、`↵` 配 "Select"、`esc` 配 "Close"（缺省英文文案，Command footer 同款惯例），键帽节点发 `data-hint-key`；外观由皮肤 `footer` / `hint` / `hintKey` 槽着装（提示串由皮肤自答，用户定 2026-12-14）
- 槽位：`classNames: panel / item / input / trailing / label / leading / list / footer / hint / hintKey`（panel 映射 `ComboboxField` 的 popover，label/leading/trailing 映射 `ComboboxField` 的标签与前后缀包装）、`styles: panel / item`；`leading` 为内容槽，缺省不渲染

### ComboboxField（同文件字段底座）

- 输入框 + 浮层的选择器基座，值/开关双模，二者以锚点关联并各自暴露槽位；导出 `ComboboxRoot`（`div`，写 `data-anchor-name`）、`ComboboxInput`（`input role="combobox"`，`id` 缺省 `useId`，`aria-expanded` 缺省 `false`）、`ComboboxContent`（`div popover="manual" tabIndex=-1 role="dialog"`，锚定 bottom/center/gap 4）、`ComboboxField`，类型 `ComboboxFieldProps` / `ComboboxRootProps` / `ComboboxInputProps` / `ComboboxContentProps` / `ComboboxFieldClassNames` / `ComboboxFieldStyles`
- `ComboboxField` 外壳即 headless `Field`（字段框与浮动标签归 Field，用户定 2026-12-12）：根 `<div>` 由 Field 渲染并承载 `data-anchor-name`，`label` 走 Field 的 `label`，`filled` 由 `value.length > 0` 派生，`invalid` 由传入的 `aria-invalid`（布尔或 `"true"`）映射
- `leading` 进 Field `prefix`：有前缀时浮动标签恒浮起——要空态文案靠 label 落值线的场景不得给前缀；`trailing` 进 `Field.suffix`
- `label` 为字符串时同步写输入框 `aria-label`；不透传 placeholder 作为空态（空态文案归 `label`）
- 浮层宽度契约：`ComboboxContent.matchWidth` / `ComboboxField.matchPanelWidth` 默认 `true`，仅此时写 `data-float-match-width="true"`，由 `useFloatingPosition` 把面板宽度锁成锚点宽度；传 `false` 时面板由自身 `classNames.popover` 定宽——日历一类自有尺寸的面板必须传 `false`（DatePicker 现已改走 `PopoverContent`，此契约留给自定义拾取）
- 组合：`anchorName` 由 useId 清洗为 `--combobox-{uid}`；根带 `data-open`；`value` / `open` 双模；`disabled` 组级禁用（输入框原生禁用、根输出 `data-disabled` / `aria-disabled`、open 强制 `false` 且 `handleOpenChange` 拒绝置真），不挂 inert
- 输入框：`aria-expanded={open}` 恒为布尔、`aria-controls` 指向面板 id、有 trailing 带 `data-trailing`；点击先走外部 `onClick`，未被 `preventDefault` 才切换开关；键盘先走外部 `onKeyDown`，Escape 关闭、关闭态 ArrowDown 打开；非受控写内部值，始终 `onValueChange`
- 面板：Escape 拦截默认并关闭；`useFloatingPanel` 以 `restoreFocus` 恢复焦点并处理外部点击，`useFloatingPosition` 随滚动/尺寸重定位；`panelRef` 可外传
- 槽位：`classNames.label/input/leading/trailing/popover`；`styles.input/leading/trailing/popover`（根 `className` / `style` 直通）