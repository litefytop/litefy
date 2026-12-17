# filter-query 工具（app/ui/utils/filter-query.ts）

做什么：筛选规则与日期 / 区间输入的纯数据层。全部为不可变纯函数或类型定义，不依赖 React 与 DOM。规则生产方（FilterCombobox 等）与执行方（`applyFilters`）共享本层；本层是 `FilterRule[]` / `FilterOperator` 契约的唯一正本。

## 步骤

### 数据

- `SortParam = { field, direction: "asc" | "desc" }`
- `FilterOperator`：`is` / `isNot` / `contains` / `notContains` / `gt` / `gte` / `lt` / `lte` / `between` / `notBetween` / `before` / `after` / `isEmpty` / `isNotEmpty`
- `FilterRule = { id, field, operator, value }`，`value: string | string[] | null`
- `FilterParam = { field, operator, value }`，规则去掉 `id`
- `DateRangeValue = { start: string | null; end: string | null }`，ISO `YYYY-MM-DD`

### 行为

- 导出上述类型与 `isDateRangeValid`、`dateRangeToInput`、`splitSegments`、`normalizeDateText`、`parseDateRangeInput`、`toFilterParams`
- `toFilterParams(rules, sort?)`：把 `FilterRule[]` 扁平化为 `{ sort, rules: FilterParam[] }`（不含 SQL / DSL 文本），拼接由消费方二次封装
- `applyFilters(rows, rules)`：逐行逐规则 AND——`is` / `isNot` 对 `String(row[field])` 任一命中 / 全不命中（string[]，精确匹配、区分大小写）；`gt` / `gte` / `lt` / `lte` 数值比较（`Number(value)`，非数值不命中）；`between` / `notBetween` 两端闭区间字典序；`before` / `after` 日期字符串比较；`contains` / `notContains` 子串命中（不区分大小写，两侧 `toLowerCase`）；`isEmpty` / `isNotEmpty` 空值判定（`null` / `undefined` / 空串）；空规则数组原样返回全量、不改入参
- `isDateRangeValid(value)`：任一端为空或 `start <= end` 时为 `true`
- `normalizeDateText(text, separators)`：ISO 直写（`2026-1-1`）补零，分隔符切出的 3 个数字段（`2003 05 19`，年/月/日按位）组装为 ISO；月 1–12、日 1–31 粗校验；返回 ISO 或 null
- `parseDateRangeInput(text, separators)`：整段或 3 段数字组装为单日期（`{ start, end: null }`），6 段数字组装为区间、2 段各自规范化；无效返回 null。`dateRangeToInput(value)` 反向回显（两端空格相连、单端原样）
- `splitSegments(text, separators?)`：按可替换分隔符集合切分并去空，默认 `,` `/` 空格 `，` `～` `~` `–`
- 全部变更走拷贝路径，不改入参

### 不做

- 自由文本多分隔符解析、跨列布尔分组、URL 持久化（远程模式走后端）