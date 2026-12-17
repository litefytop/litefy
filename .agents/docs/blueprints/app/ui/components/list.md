# List 骨架（app/ui/components/list.tsx）

做什么：静态内容列表——「字段配置 + 数据」渲染成原生 `<ul>`；条目可竖排成卡片或横排成行，共用同一 DOM 与原生语义；不承担选择、键盘导航、排序与表格能力。

## 步骤

### 导出

- 组件：`List`
- 类型：`ListField<T>`、`ListAccessor<T>`、`ListClassNames`、`ListProps<T>`

### 行为 / 状态

- `ListField<T>`：`key`（兼缺省标签与取值字段）、`header`（缺省 `key`）、`render(row)`（缺省 `String(row[key] ?? "")`）、`primary`（主字段标记——首个标真做条头，无标记取首个字段）、`className`。
- 方向 `orientation`：`"horizontal"`（默认）/ `"vertical"` / `"auto"`。`horizontal` 固定横排、`vertical` 固定竖排；`auto` 由根 `ul` 的 `ResizeObserver` 测宽决定：≥ 640px 横排，否则竖排（640px 对齐 Tailwind sm）。显式方向跳过测量，仍输出同名 `data-layout`（`"row"` / `"card"`），皮肤不感知来源。
- `card`（默认 `false`）：`true` 每条独立卡面，`false` 全部条目包在一张容器内；落 `data-surface="card" | "group"`；不设无背景模式；与方向正交。
- 紧凑态：横排（`layout === "row"`）、有明细字段（`restFields.length > 0`）且 `media` / `meta` / `description` / `footer` / `time` 全缺席时，落 `data-compact="true"`，否则 `"false"`；判定在骨架，皮肤只读标记。
- 可选槽位 `ListAccessor<T> = (row: T) => React.ReactNode`：`media` / `meta` / `heading` / `description` / `footer` / `time`；缺省或返回 `null` / `undefined` 不渲染空壳；`heading` 提供时替代主字段做条头（避开原生 `title` 属性）；`time` 固定落文本块末尾（横排右端）。
- 结构：根 `ul`（内部 ref 测量；`className` 与 `styles.root` 落根，其余原生 props 透传，`aria-label` 命名列表）> 条 `li`（key 取 `rowKey?.(row) ?? String(i)`，挂 `styles.item`）> 媒体 `div`（`classNames.media`）+ 文本块 `div`（`classNames.content`）> 元信息 `div`（`classNames.meta`）+ 条头 `span`（`classNames.heading`）+ 摘要 `p`（`classNames.description`）+ 明细区 `div`（`classNames.body`，除主字段外字段非空才渲染）> 字段行 `div`（`[field.className, classNames.field].filter(Boolean).join(" ")`，key 取字段 `key`）> 字段标签 `span`（`classNames.fieldLabel`）+ 字段值 `span`（`classNames.fieldValue`）> 脚注 `div`（`classNames.footer`）+ 时间 `span`（`classNames.time`）。行内顺序固定：media → meta → heading → description → fields → footer → time；字段行标签左值右。
- 解析后的 `data-layout` 与 `data-surface` 同时落根 `ul`、条 `li`、空态 `li` 与骨架自有槽位节点（`media` / `content` / `meta` / `description` / `body` / `field` / `footer` / `time`）；皮肤禁从根用后代选择器给骨架节点定样式。
- `data-compact` 落条 `li`、`content`、`body` 与每个 `field`（空态不落）；`heading` 不落。
- `fields` 为空数组不渲染明细区；可选槽全缺席时只剩条头，仍是合法列表项。
- 空态：`data` 为空渲染单 `li`（`classNames.empty`），内容 `empty ?? (loading ? "Loading..." : "No data")`；`loading` 只影响空态文案。
- 槽位：`classNames: item / media / content / meta / heading / description / body / field / fieldLabel / fieldValue / footer / time / empty`（根走 `className`，不设 root 槽）；`styles: root / item`。
- 无 role 覆盖、无 tabIndex、无 `aria-selected`、无 data 状态钩子；静态件禁 hover 与一切交互态。
- 无障碍：原生 `ul` / `li` 语义；媒体替代文本由消费方自带；元信息、摘要、脚注与时间为相邻文本节点；三种面与两种方向 DOM 与语义一致。

### 待定项

- 行选择、整条可点与「当前项」高亮不进本版；当前项语义另立蓝图用 `data-current` + `aria-current`，不用 hover。
- `ListField` 与 `TableColumn` 互不通用，不做适配层。