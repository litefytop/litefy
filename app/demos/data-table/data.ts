/* DataTable demo 共用数据（非 demo 文件）：任务清单、列配置与外挂高级筛选的字段契约。 */
import {
  addDays,
  applyFilters,
  currentDate,
  toISODate,
  type FilterComboboxField,
  type FilterOperator,
  type FilterRule,
  type TableColumn,
  type TableFilterFetcher,
} from "@/ui";

export interface Task {
  title: string;
  owner: string;
  status: "Todo" | "Doing" | "Done";
  priority: "High" | "Medium" | "Low";
  points: number;
  dueDate: string;
}

export const STATUS_OPTIONS = ["Todo", "Doing", "Done"];

export const PRIORITY_OPTIONS = ["High", "Medium", "Low"];

/* 到期日按今天相对生成：日期筛选的快捷项（今天 / 未来 7 天 / 本月）与数据同源，
   点快捷项必然筛得到行，不会出现空表假象。 */
const today = currentDate();
const dueIn = (days: number): string => toISODate(addDays(today, days));

export const tasks: Task[] = [
  { title: "Design review", owner: "Ada", status: "Doing", priority: "High", points: 8, dueDate: dueIn(-13) },
  { title: "API integration", owner: "Linus", status: "Todo", priority: "Medium", points: 5, dueDate: dueIn(3) },
  { title: "Write tests", owner: "Grace", status: "Doing", priority: "Low", points: 3, dueDate: dueIn(-2) },
  { title: "Release notes", owner: "Edsger", status: "Done", priority: "Low", points: 1, dueDate: dueIn(-12) },
  { title: "Fix flaky test", owner: "Ada", status: "Todo", priority: "High", points: 5, dueDate: dueIn(6) },
  { title: "Update docs", owner: "Linus", status: "Done", priority: "Medium", points: 2, dueDate: dueIn(-9) },
  { title: "Refactor hooks", owner: "Grace", status: "Doing", priority: "High", points: 8, dueDate: dueIn(11) },
  { title: "Optimize bundle", owner: "Edsger", status: "Todo", priority: "Low", points: 13, dueDate: dueIn(13) },
  { title: "Audit tokens", owner: "Hedy", status: "Done", priority: "High", points: 13, dueDate: dueIn(9) },
  { title: "Ship release", owner: "Barbara", status: "Todo", priority: "Medium", points: 21, dueDate: dueIn(17) },
];

/* 文字列筛选的远程候选示例（模拟服务端检索）：姓名在真实表里几十万行，不可能把全量值塞进面板 */
const ownerFetcher: TableFilterFetcher = ({ keyword, page, size }) => {
  const all = [...new Set(tasks.map((task) => task.owner))]
    .filter((owner) => owner.toLowerCase().includes(keyword.toLowerCase()));
  const start = (page - 1) * size;
  return Promise.resolve({ list: all.slice(start, start + size), total: all.length });
};

export const taskColumns: TableColumn<Task>[] = [
  { key: "title", header: "Task", span: 3, sortable: true, filterable: true, filterType: "text" },
  { key: "owner", header: "Owner", span: 2, sortable: true, filterable: true, filterType: "text", filterFetcher: ownerFetcher },
  { key: "status", header: "Status", span: 2, sortable: true, filterable: true, filterType: "enum", options: STATUS_OPTIONS },
  { key: "priority", header: "Priority", span: 2, sortable: true, filterable: true, filterType: "enum", options: PRIORITY_OPTIONS },
  { key: "points", header: "Points", sortable: true, filterable: true, filterType: "number" },
  { key: "dueDate", header: "Due date", sortable: true, filterable: true, filterType: "date" },
];

const TEXT_OPERATORS: FilterOperator[] = ["contains", "is", "isEmpty"];
const ENUM_OPERATORS: FilterOperator[] = ["is", "isNot"];
const NUMBER_OPERATORS: FilterOperator[] = ["gt", "lt", "between"];
const DATE_OPERATORS: FilterOperator[] = ["before", "after", "between"];

/* 工具栏外挂高级筛选的字段契约：规则先在 demo 里筛一遍，再交给 DataTable 叠加列头筛选 */
export const ADVANCED_FIELDS: FilterComboboxField[] = [
  { name: "title", label: "Task", type: "text", aliases: ["name", "summary"], operators: TEXT_OPERATORS },
  { name: "owner", label: "Owner", type: "text", aliases: ["assignee"], operators: ["is", "contains"] },
  { name: "status", label: "Status", type: "enum", operators: ENUM_OPERATORS, options: STATUS_OPTIONS.map((value) => ({ label: value, value })) },
  { name: "priority", label: "Priority", type: "enum", operators: ENUM_OPERATORS, options: PRIORITY_OPTIONS.map((value) => ({ label: value, value })) },
  { name: "points", label: "Points", type: "number", operators: NUMBER_OPERATORS },
  { name: "dueDate", label: "Due date", type: "date", operators: DATE_OPERATORS },
];

/* FilterCombobox 的「is / isNot」值是单值字符串，内置执行器要字符串数组——这里对齐契约 */
export const toQueryRules = (rules: FilterRule[]): FilterRule[] =>
  rules.map((rule) => {
    if (rule.operator !== "is" && rule.operator !== "isNot")
      return rule;
    if (Array.isArray(rule.value) || rule.value === null)
      return rule;
    return { ...rule, value: [rule.value] };
  });

/* demo 侧先把高级筛选落成数据，DataTable 再在结果上叠加列头筛选与排序 */
export const rowsWithAdvanced = (rules: FilterRule[]): Task[] => applyFilters(tasks, toQueryRules(rules));
