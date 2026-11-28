# CardTable 骨架（app/ui/components/card-table.tsx）

- 职责：数据卡片列表：把「字段配置 + 数据」渲染成卡列表，供移动端 / 窄容器场景与 Table 并存、由消费方二选一；不承担表格能力——排序、列拖、行选择、虚拟滚动均不在能力内；卡为静态展示件，禁 hover 与一切交互态。

## 结构 / 槽位

- 导出 `CardTable`；类型 `CardField<T>`、`CardTableClassNames`
- 字段 `CardField<T>`：`key` 兼作缺省字段标签与取值字段；`header`（字段标签，缺省 `key`）；`render(row)`（缺省 `String(row[key] ?? "")`）；`primary`（卡头字段标记——首个标真的字段做卡头并退出明细，无标记时缺省取首个字段）；`className`（字段行附加类）
- 结构：根 `ul`（直挂 `className` 与 `styles.root`，其余 props 透传，消费方经根 props 如 `aria-label` 为列表命名）> 卡 `li`（React key 取 `rowKey?.(row) ?? String(i)`，挂 `styles.item`）> 卡头 `span`（`classNames.title`，渲主字段值）+ 明细区 `div`（`classNames.body`，除卡头外字段非空才渲染）> 字段行 `div`（`[field.className, classNames.field].filter(Boolean).join(" ")`，React key 取字段 `key`）> 字段标签 `span`（`classNames.fieldLabel`，渲 `header ?? key`）+ 字段值 `span`（`classNames.fieldValue`，渲取值）
- `fields` 为空数组时卡内不渲染卡头与明细，仅剩空卡盒
- 空态：`data` 为空渲染单 `li`（`classNames.empty`），内容 `empty ?? (loading ? "Loading..." : "No data")`；`loading` 只影响空态文案
- 槽位：`classNames: item / title / body / field / fieldLabel / fieldValue / empty`（根走 `className`，不设 root 槽）；`styles: root / item`
- 无 data-* 钩子（静态件，无状态形）；无图标位
- 无障碍：根 `ul` / 卡 `li` 走原生列表语义；字段标签与值是相邻文本节点，不另设 role 与 aria

## 待定项

- 行选择（卡角复选框）与整卡可点（CardButton 形态）不进本版；待消费诉求出现再补蓝图。
- `CardField` 与 Table 的 `TableColumn` 互不通用，互转由消费方自写，不做适配层。
