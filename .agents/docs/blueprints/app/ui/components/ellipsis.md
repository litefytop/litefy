# Ellipsis 骨架（app/ui/components/ellipsis.tsx）

做什么：单行省略文本——放不下时单行省略并在行尾给出「展开 / 查看全文」触发钮；`mode="popover"`（缺省）在浮层展示原文（可选中复制），`mode="inline"` 原地展开全文、触发钮（「收起」）跟在正文末尾同一行流内；放得下时纯文本无按钮。不做多行省略、不做复制按钮。

## 组合

- [button](./button.md) — 使用其 `Button`
- [popover](./popover.md) — 使用其 `PopoverContent`、`usePopoverTrigger`（仅 popover 模式）

## 步骤

### 结构 / 槽位

- 导出 `Ellipsis` 与类型 `EllipsisProps`、`EllipsisClassNames`、`EllipsisStyles`。
- props：`children`（展示与浮层 / 展开共用）、`label`（收起态按钮文案，缺省 `"View full text"`）、`collapseLabel`（inline 展开态，缺省 `"Show less"`）、`mode`（`"popover" | "inline"`，缺省 `"popover"`）、`open` / `defaultOpen=false` / `onOpenChange`（popover 为浮层开合，inline 为展开态）、`alignX`（`"start" | "center" | "end"`，缺省 `"start"`，仅 popover）、`placement`（仅 popover）、`className` / `style`、`classNames` / `styles` 五槽 `root / content / trigger / panel / body`；其余 `span` 原生属性落根。
- 结构：根 `span`（`data-ellipsis`、`data-truncated`、`data-collapsed` / `data-expanded`）→ 内容 `span`（`data-ellipsis-content`，省略落点，子节点 `children`）→ 触发钮（`Button` 渲染原生 `button`，`data-ellipsis-trigger`）→ 仅 popover 渲染 `PopoverContent`（`id={panelId}`、`aria-labelledby={triggerId}`）→ 正文容器 `div`（`data-ellipsis-body`，只包 `children` 原文）。
- `className` / `style` 只落根；inline 只用 `root / content / trigger` 三槽，`panel / body` 不渲染。

### 行为 / 状态

- 截断检测：`useLayoutEffect` 首绘前与每次提交后量内容节点 `scrollWidth > clientWidth` 写内部 `truncated` 与根 `data-truncated`；`ResizeObserver` 监听内容节点、`document.fonts.ready` 后各重测；变宽放得下回到未截断态。
- 展开状态：`expanded = mode === "inline" && innerOpen`；根收起态输出 `data-collapsed`、展开态 `data-expanded`；popover 恒为收起态。
- 触发钮只在 `truncated || innerOpen` 时渲染：未截断纯文本；popover 打开期间即使放得下也保留按钮作浮层锚点，关闭后消失；inline 展开态保留作「收起」入口。
- 触发钮文案：inline 且 `innerOpen` 取 `collapseLabel`，其余取 `label`。
- popover 模式：触发钮接线取 `usePopoverTrigger({ open: innerOpen, onOpenChange: handleOpenChange })` 的 `triggerProps`，`aria-haspopup` 覆写 `"dialog"`，另接 `id={triggerId}`、`aria-controls={panelId}`；id 由 `useId` 去符号生成（`ellipsis-trigger-{uid}` / `ellipsis-{uid}`）。
- inline 模式：触发钮不接锚点与 `aria-haspopup`，原生点击切换 `handleOpenChange(!innerOpen)`，接 `aria-expanded={innerOpen}`、`aria-controls={contentId}`（`ellipsis-content-{uid}`），内容节点 `id={contentId}`；不渲染 `PopoverContent`，无 Esc / 外部点击关闭。
- 浮层开合双模：`open` 传值受控，否则内部态（初值 `defaultOpen`），`handleOpenChange` 先回写再回调 `onOpenChange`。
- `PopoverContent` 吃 `contentProps`、`anchorName`、`alignX`、`placement`、`open`、`onOpenChange`；Esc 与外部点击关闭、焦点归还由它承担；浮层正文只在 `innerOpen` 为真时挂载。