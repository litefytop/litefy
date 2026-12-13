# filter-query 工具（app/ui/utils/filter-query.ts）

做什么：筛选规则与日期/区间输入的纯数据层。全部为不可变纯函数或类型定义，不依赖 React 与 DOM。规则生产方（FilterCombobox、筛选方案实验里的候选面板）与规则执行方（`applyFilters`，当前由筛选方案实验的候选 demo 调用）共享本层——工具不绑定任何具体组件。Filter 组件已删除（用户定 2026-12-08），本层是 `FilterRule[]` / `FilterOperator` 契约的唯一正本。

## 步骤

### 数据

- `SortParam = { field, direction: "asc" | "desc" }`
- `FilterOperator`：`is` / `isNot` / `contains` / `notContains` / `gt` / `gte` / `lt` / `lte` / `between` / `notBetween` / `before` / `after` / `isEmpty` / `isNotEmpty`
- `FilterRule = { id, field, operator, value }`，`value: string | string[] | null`
- `FilterParam = { field, operator, value }`，规则去掉 `id` 的扁平形态
- `DateRangeValue = { start: string | null; end: string | null }`，ISO `YYYY-MM-DD`

### 行为

- 导出上述类型与 `isDateRangeValid`、`dateRangeToInput`、`splitSegments`、`normalizeDateText`、`parseDateRangeInput`、`toFilterParams`
- `toFilterParams(rules, sort?)` 把 `FilterRule[]` 扁平化为 `{ sort, rules: FilterParam[] }`（`field` / `operator` / `value`，不含任何 SQL 或 DSL 文本）：如何拼进 SQL、DSL 或 ORM 由消费方二次封装，工具不代劳
- `applyFilters(rows, rules)`（用户定 2026-12-08，数据表格内置过滤的执行器；当前由筛选方案实验的候选 demo 调用）：逐行逐规则 AND——`is` / `isNot` 对 `String(row[field])` 任一命中 / 全不命中（string[] 值，枚举值精确匹配、区分大小写），`gt` / `gte` / `lt` / `lte` 数值比较（`Number(value)`，非数值行不命中），`between` / `notBetween` 区间（`[start, end]` 两端闭区间字典序比较），`before` / `after` 日期字符串比较，`contains` / `notContains` 子串命中（用户定 2026-12-10：不区分大小写——两侧 `toLowerCase` 后比较，与 FilterCombobox 的候选过滤、值清单搜索同口径），`isEmpty` / `isNotEmpty` 空值判定（`null` / `undefined` / 空串）；空规则数组原样返回全量、不修改入参；消费方也可脱离 Table 直接取用
- `isDateRangeValid(value)`：任一端为空或 `start <= end` 时为 `true`
- `normalizeDateText(text, separators)`：日期输入按位置自动格式化——ISO 直写（`2026-1-1`）规范化补零，分隔符切出的 3 个数字段（`2003 05 19`，年/月/日按位）组装为 ISO；月 1–12、日 1–31 粗校验。返回规范 ISO 或 null
- `parseDateRangeInput(text, separators)`：轻量日期输入解析——整段或 3 段数字组装为单日期（产出 `{ start, end: null }`），6 段数字组装为区间、2 段各自规范化为区间；无效返回 null。`dateRangeToInput(value)` 反向给出可再解析的输入回显（两端空格相连、单端原样）
- `splitSegments(text, separators?)`：按可替换分隔符集合切分并去空，默认分隔符 `,` `/` 空格 `，` `～` `~` `–`
- 全部变更走拷贝路径，不修改入参

### 不做

- 自由文本多分隔符解析、跨列布尔分组、URL 持久化（远程模式关掉内置执行走后端，属消费方编排）
