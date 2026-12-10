/* 筛选方案实验的共用数据（非 demo 文件）：任务清单与列取值全集。 */
import type { FilterKind } from "./lab-kinds";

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

export const tasks: Task[] = [
  { title: "Design review", owner: "Ada", status: "Doing", priority: "High", points: 8, dueDate: "2026-01-05" },
  { title: "API integration", owner: "Linus", status: "Todo", priority: "Medium", points: 5, dueDate: "2026-01-12" },
  { title: "Write tests", owner: "Grace", status: "Doing", priority: "Low", points: 3, dueDate: "2026-01-09" },
  { title: "Release notes", owner: "Edsger", status: "Done", priority: "Low", points: 1, dueDate: "2025-12-28" },
  { title: "Fix flaky test", owner: "Ada", status: "Todo", priority: "High", points: 5, dueDate: "2026-01-15" },
  { title: "Update docs", owner: "Linus", status: "Done", priority: "Medium", points: 2, dueDate: "2025-12-30" },
  { title: "Refactor hooks", owner: "Grace", status: "Doing", priority: "High", points: 8, dueDate: "2026-01-20" },
  { title: "Optimize bundle", owner: "Edsger", status: "Todo", priority: "Low", points: 13, dueDate: "2026-01-22" },
  { title: "Audit tokens", owner: "Hedy", status: "Done", priority: "High", points: 13, dueDate: "2026-01-18" },
  { title: "Ship release", owner: "Barbara", status: "Todo", priority: "Medium", points: 21, dueDate: "2026-01-26" },
];

export const valueCollator = new Intl.Collator(undefined, { numeric: true });

/* 列配置：宽度权重、筛选类型与 enum 值全集，四个方案共用 */
export const taskColumns: TaskColumn[] = [
  { key: "title", header: "Task", span: 3, kind: "text" },
  { key: "owner", header: "Owner", span: 2, kind: "text" },
  { key: "status", header: "Status", span: 2, kind: "enum", options: STATUS_OPTIONS },
  { key: "priority", header: "Priority", span: 2, kind: "enum", options: PRIORITY_OPTIONS },
  { key: "points", header: "Points", kind: "number" },
  { key: "dueDate", header: "Due date", kind: "date" },
];

export interface TaskColumn {
  key: keyof Task & string;
  header: string;
  span?: number;
  kind: FilterKind;
  options?: string[];
}

/* 某列的候选值全集：enum 用声明序，其余按字母序（数字感知） */
export function valuesOf(key: keyof Task, options?: string[]): string[] {
  if (options)
    return options;
  const seen = new Set<string>();
  for (const row of tasks)
    seen.add(String(row[key]));
  return [...seen].toSorted(valueCollator.compare);
}
