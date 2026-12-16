# Ellipsis 骨架（app/ui/components/ellipsis.tsx）

做什么：单行省略文本——内容放不下时单行省略并在行尾给出「展开/查看全文」触发钮；`mode="popover"`（缺省）在浮层中完整展示原文（可选中复制），`mode="inline"` 在宿主内原地展开全文、触发钮（「收起」）跟在正文末尾同一行流内，再点收起（行高随内容变化）；放得下时是纯文本、不出触发钮。边界：不做多行省略、不做复制按钮；`title` 原生提示不再承担截断替代。

## 组合

- [button](./button.md) — 使用其 `Button`
- [popover](./popover.md) — 使用其 `PopoverContent`、`usePopoverTrigger`（仅 popover 模式）

## 步骤

### 结构 / 槽位

- 导出 `Ellipsis` 与类型 `EllipsisProps`、`EllipsisClassNames`、`EllipsisStyles`
- props：`children`（展示与浮层/展开共用的同一份内容）、`label`（收起态触发钮文案，缺省 `"View full text"`）、`collapseLabel`（inline 展开态触发钮文案，缺省 `"Show less"`）、`mode`（`"popover" | "inline"`，缺省 `"popover"`）、`open` / `defaultOpen=false` / `onOpenChange`（popover 为浮层开合，inline 为展开状态）、`alignX`（`"start" | "center" | "end"`，缺省 `"start"`，仅 popover）、`placement`（`PopoverContent` 的定位覆盖，仅 popover）、`className` / `style`、`classNames` / `styles` 五槽 `root / content / trigger / panel / body`；其余 `span` 原生属性落根
- 结构：根 `span`（输出 `data-ellipsis`、`data-truncated`、`data-collapsed` / `data-expanded`）→ 内容 `span`（`data-ellipsis-content`，省略落点，子节点即 `children`）→ 触发钮（`Button` 渲染原生 `button`，`data-ellipsis-trigger`）→ 仅 popover 模式渲染 `PopoverContent`（`id={panelId}`、`aria-labelledby={triggerId}`）→ 正文容器 `div`（`data-ellipsis-body`，只包 `children` 原文）
- `className` / `style` 只落根 `span`；槽位类与内联样式分别经 `classNames` / `styles` 的五个键下发；inline 模式只用 `root / content / trigger` 三槽，`panel / body` 不渲染

### 行为 / 状态

- 截断检测：`useLayoutEffect` 在首绘前与每次提交后量内容节点 `scrollWidth > clientWidth` 写入内部 `truncated`，同时写根 `data-truncated`；`ResizeObserver` 监听内容节点、`document.fonts.ready` 后各重测一次；容器变宽放得下时回到未截断态
- 展开状态：`expanded = mode === "inline" && innerOpen`；根在收起态输出 `data-collapsed`、在展开态输出 `data-expanded`；popover 模式恒为收起态（浮层打开不改写内容截断态）
- 触发钮只在 `truncated || innerOpen` 时渲染：未截断时是纯文本（不占焦点、不发按钮），已截断时出钮；popover 打开期间即使内容变为放得下也保留触发钮作浮层锚点，关闭后消失；inline 展开态保留触发钮作「收起」入口
- 触发钮文案：inline 且 `innerOpen` 时取 `collapseLabel`，其余取 `label`
- popover 模式：触发钮接线取 `usePopoverTrigger({ open: innerOpen, onOpenChange: handleOpenChange })` 的 `triggerProps`（含 `data-anchor-name`、点击切换、`preventDefault`、`aria-expanded`），`aria-haspopup` 覆写为 `"dialog"`，另接 `id={triggerId}`、`aria-controls={panelId}`；`triggerId` / `panelId` 由 `useId` 去符号生成（`ellipsis-trigger-{uid}` / `ellipsis-{uid}`）
- inline 模式：触发钮不接 `usePopoverTrigger` 的锚点与 `aria-haspopup`，原生点击切换 `handleOpenChange(!innerOpen)`，接 `aria-expanded={innerOpen}`、`aria-controls={contentId}`（`ellipsis-content-{uid}`），内容节点接 `id={contentId}`；不渲染 `PopoverContent`，无 Esc / 外部点击关闭，靠触发钮或 `onOpenChange` 收起
- 浮层开合双模：`open` 传值即受控，否则内部态（初值 `defaultOpen`），`handleOpenChange` 先回写内部态再回调 `onOpenChange`；触发钮点击切换
- 浮层：`PopoverContent` 吃 `usePopoverTrigger` 的 `contentProps`、`anchorName`、`alignX`、`placement`、`open`、`onOpenChange`；Esc 与外部点击关闭、关闭后焦点还给触发钮（`PopoverContent` 缺省 `autofocus` / `restoreFocus`）均由它承担；浮层正文只在 `innerOpen` 为真时挂载（关闭态不把整段长文本复制进 DOM）
- 槽位：无自造子组件；`classNames` / `styles` 五槽见上