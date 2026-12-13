# List 骨架（app/ui/components/list.tsx）

做什么：静态内容列表——把「字段配置 + 数据」渲染成原生 `<ul>` 列表；条目可竖排成卡片或横排成行，两种形态共用同一份 DOM 与原生列表语义，不承担选择、键盘导航、排序与表格能力。条目可带可选的媒体、元信息、摘要、脚注与时间，形成「媒体 + 文本块」的统一行结构。

## 步骤

### 导出

- 组件：`List`
- 类型：`ListField<T>`、`ListAccessor<T>`、`ListClassNames`、`ListProps<T>`

### 行为 / 状态

- 字段 `ListField<T>`：`key` 兼作缺省字段标签与取值字段；`header`（字段标签，缺省 `key`）；`render(row)`（缺省 `String(row[key] ?? "")`）；`primary`（主字段标记——首个标真的字段做条头并退出明细，无标记时缺省取首个字段）；`className`（字段行附加类）
- 方向 `orientation`：`"horizontal"`（默认）/ `"vertical"` / `"auto"`。`horizontal` 固定横排、`vertical` 固定竖排；`auto` 由根 `ul` 的 `ResizeObserver` 测宽决定，宽 ≥640px 横排否则竖排。显式方向跳过测量仍输出同名 `data-layout`（`"row"` / `"card"`），皮肤不感知来源；640px 为经验规则（对齐 Tailwind sm 断点），因离散形态判定不能由 class 表达，故留在骨架
- 卡面 `card`：`boolean`（默认 `false`）。`true` 每条独立卡面，`false` 全部条目包在一张白色容器内；落 `data-surface="card" | "group"`，皮肤只读解析后的两值。不设无背景模式——有内容的条目必须有承载面（折叠面板同律）。卡面与方向正交
- 紧凑态：横排（`layout === "row"`）、有明细字段（`restFields.length > 0`）且 `media` / `meta` / `description` / `footer` / `time` 全部缺席时，落 `data-compact="true"`，否则 `"false"`。紧凑态让标题与字段在同一水平流里排成一行，供字段型列表（下载地址、设置项）使用；富槽位行（文章列表）保持文本块纵向堆叠。判定在骨架完成，皮肤只读标记，不自行推断槽位
- 可选槽位 `ListAccessor<T> = (row: T) => React.ReactNode`：`media` / `meta` / `heading` / `description` / `footer` / `time`。槽位缺省不渲染；提供了 accessor 但返回 `null` / `undefined` 时也不渲染空壳。`heading` 提供时替代主字段做条头，命名为 heading 而非 title 以避开根 `ul` 的原生 `title` 属性；`media` 只决定节点来源（图片、图标、头像均可），缩略图的位置、尺寸与两态排布由组件固定；`time` 固定落在文本块末尾（横排右端），与 `footer` 的补充说明分工
- 结构：根 `ul`（内部 ref 测量；`className` 与 `styles.root` 落根，其余原生 props 透传，消费方经 `aria-label` 命名列表，`title` 仍是原生提示属性而非槽位）> 条 `li`（React key 取 `rowKey?.(row) ?? String(i)`，挂 `styles.item`）> 可选媒体 `div`（`classNames.media`）+ 文本块 `div`（`classNames.content`）> 可选元信息 `div`（`classNames.meta`）+ 条头 `span`（`classNames.heading`，渲 `heading?.(row)` 或主字段值）+ 可选摘要 `p`（`classNames.description`）+ 明细区 `div`（`classNames.body`，除主字段外字段非空才渲染）> 字段行 `div`（`[field.className, classNames.field].filter(Boolean).join(" ")`，React key 取字段 `key`）> 字段标签 `span`（`classNames.fieldLabel`，渲 `header ?? key`）+ 字段值 `span`（`classNames.fieldValue`，渲取值）+ 可选脚注 `div`（`classNames.footer`）+ 可选时间 `span`（`classNames.time`）。行内槽位顺序固定：media → meta → heading → description → fields → footer → time；文本块内按该顺序排列，字段行内部仍标签左值右
- 解析后的 `data-layout`（`"row"` / `"card"`）与 `data-surface`（`"group"` / `"card"`）同时落根 `ul`、条 `li`、空态 `li` 与骨架自有槽位节点（`media` / `content` / `meta` / `description` / `body` / `field` / `footer` / `time`），供皮肤在各自节点上读；皮肤禁从根用后代选择器给骨架自有节点定样式
- `data-compact`（`"true"` / `"false"`）落条 `li`、`content`、`body` 与每个 `field`（空态不落）；`heading` 不落，它只按文本槽渲染
- `fields` 为空数组时条内不渲染明细区；所有可选槽位均缺席时只剩条头，仍是一条合法列表项
- 空态：`data` 为空渲染单 `li`（`classNames.empty`），内容 `empty ?? (loading ? "Loading..." : "No data")`；`loading` 只影响空态文案
- 槽位：`classNames: item / media / content / meta / heading / description / body / field / fieldLabel / fieldValue / footer / time / empty`（根走 `className`，不设 root 槽）；`styles: root / item`
- 无 role 覆盖、无 tabIndex、无 `aria-selected`、无 data 状态钩子；静态件禁 hover 与一切交互态
- 无障碍：根 `ul` / 条 `li` 走原生列表语义；媒体节点的替代文本由消费方自带（装饰图 `alt=""`），骨架不代写；元信息、摘要、脚注与时间是相邻文本节点，不另设 role；三种面与两种方向的 DOM 与语义完全一致，宽度变化不改变可访问性树

### 待定项

- 行选择（条角复选框）、整条可点（CardButton 形态）与「当前项」高亮不进本版；若出现当前项语义，另立蓝图以 `data-current` + `aria-current` 表达，不用 hover。
- `ListField` 与 Table 的 `TableColumn` 互不通用，互转由消费方自写，不做适配层。
