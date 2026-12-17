# combobox-query 工具（app/ui/utils/combobox-query.ts）

做什么：一行 combobox 筛选器的纯数据层。字段与操作符候选生成、枚举字段值候选、按操作符的值校验、区间值切分、值阶段提示文案解析、规则增删、文案契约。不依赖 React 与 DOM。

## 组合

- [filter-query](./filter-query.md) — 使用其 `FilterOperator`、`FilterRule`、`normalizeDateText`、`splitSegments`

## 步骤

### 数据

- `FilterComboboxField { name, label, type, aliases?, operators: FilterOperator[], options? }`：字段与允许的操作符由开发者维护
- `FilterComboboxState { stage: "field" | "operator" | "value"; field: string | null; operator: FilterOperator | null; rules: FilterRule[] }`
- `FilterComboboxTexts`：用户可见文案集中于此，每项可选、带英文默认值：`triggerText`（`Filter`）、输入框占位、候选空态、阶段提示、`operatorLabels`（`is: "is"`、`isNot: "is not"`、`contains: "contains"`、`notContains: "does not contain"`、`gt: "greater than"`、`gte: "at least"`、`lt: "less than"`、`lte: "at most"`、`between: "between"`、`notBetween: "not between"`、`before: "before"`、`after: "after"`、`isEmpty: "is empty"`、`isNotEmpty: "is not empty"`）、区间校验错误、`removeLabel`、`submitText`、`cancelDraftText`（`Cancel draft`）、`clearText`（`Clear all`）、`enterSelectText`（`Select`）/ `escHintText`（`Cancel`）/ `enterEditText`（`Edit`）/ `deleteHintText`（`Delete`）/ `spaceSearchText`（`Search fields`）、`dateValueHint`（`Format YYYY-MM-DD`）、`separatorLabel`（`Separate with`）与 `separatorKeys`（`["␣", ",", "/"]`）、`dateSeparatorKeys`（`["␣", ",", "/", "-"]`）、带 `{count}` 占位的 `resultCountText`（`{count} results`）；无硬编码英文残留
- `separators`：区间值切分符数组，默认 `, / 空格 ， ～ ~ –`（不含 `-`——兼负号与 ISO 日期连字符）；可由宿主整体替换

### 行为

- `suggestFields(fields, query)`：按名称、标签、别名过滤，空查询列全部
- `suggestOperators(field, query, texts)`：只返回该列 `operators` 配置项，名称取 `texts.operatorLabels`，不附键名
- `suggestValues(field, query)`：仅带 `options` 的枚举字段有产出；按 label 与 value 过滤，空查询列全部；id 形如 `value:<value>`，label 取选项 label、detail 取选项 value；其余字段返回空数组（数字与日期不做值候选）
- `FilterValueHint = { type: "text"; text } | { type: "keys"; label?; keys: string[] }`：text 渲染纯文本、keys 渲染解释文字 + `<kbd>` 键帽序列
- `resolveValueHint(field, operator, texts)`：返回 `FilterValueHint[]`——区间操作符必带键帽分隔符提示（数字 `separatorKeys`、日期 `dateSeparatorKeys`）；日期字段在任何带值操作符下必带格式提示（`dateValueHint`）：日期区间 = 格式 + 键帽两条、数字区间 = 仅键帽、日期单值 = 仅格式、其余空数组；供骨架拼 `aria-describedby`
- `normalizeDateText(text, separators)`：日期输入按位置自动格式化——ISO 直写（`2026-1-1`）补零，`␣` 等分隔符切出的 3 个数字段（`2003 05 19`，年/月/日按位）组装为 ISO；月 1–12、日 1–31 粗校验；返回规范 ISO 或 null。实现归 `filter-query.ts`，本模块转出口
- `parseRangeValue(text, options)`：日期优先取前两个 ISO 日期；日期下 6 个数字段按位组装两个日期；其余按分隔符切出两个值去空格（数字无 `-` 分隔，负号安全）；返回 `{ start, end }` 或 null
- `validateValue(operator, text, field, texts, separators)`：无值操作符恒真；单值——日期经 `normalizeDateText`、数字可解析、枚举命中选项、文本非空；区间走 `parseRangeValue`，两端各自规范化并校验字段类型（失败 `texts.invalidRangeText`），起始不得大于结束（数字按数值、日期按 ISO 比较，失败 `texts.invertedRangeText`，默认 `Start must not exceed end`）
- `appendRule` / `replaceRule` / `removeRule` / `clearRules` 全部走拷贝路径，不改入参
- `describeRule` 用 `texts` 操作符名称拼 chip 文案

### 不做

- 括号分组、AND/OR 切换、异步字段搜索、富文本值编辑器、URL 持久化、多日期格式解析