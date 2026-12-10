"use client";

import { useState } from "react";
import { FilterCombobox, applyFilters, type FilterComboboxField, type FilterRule } from "@/ui";
import { OPERATOR_MENU } from "./lab-kinds";
import { LabTable, type LabColumn } from "./lab-table";
import { PRIORITY_OPTIONS, STATUS_OPTIONS, taskColumns, tasks, type Task } from "./lab-data";

/* 方案 D：token 式组合筛选器（Linear / 命令面板口径）——工具栏一个「Filter」，
   面板里按字输入「字段 → 条件 → 值」成条，条件以列表回显；排序留在表头点击。 */

const fields: FilterComboboxField[] = [
  { name: "title", label: "Task", type: "text", aliases: ["name", "summary"], operators: OPERATOR_MENU.text.map((item) => item.value) },
  { name: "owner", label: "Owner", type: "text", aliases: ["assignee"], operators: ["is", "contains"] },
  { name: "status", label: "Status", type: "enum", operators: ["is", "isNot"], options: STATUS_OPTIONS.map((value) => ({ label: value, value })) },
  { name: "priority", label: "Priority", type: "enum", operators: ["is", "isNot"], options: PRIORITY_OPTIONS.map((value) => ({ label: value, value })) },
  { name: "points", label: "Points", type: "number", operators: OPERATOR_MENU.number.map((item) => item.value) },
  { name: "dueDate", label: "Due date", type: "date", operators: OPERATOR_MENU.date.map((item) => item.value) },
];

/* FilterCombobox 的「is」值是单值字符串，内置执行器要字符串数组——这里对齐契约 */
const toQueryRules = (rules: FilterRule[]): FilterRule[] =>
  rules.map((rule) => {
    if (rule.operator !== "is" && rule.operator !== "isNot")
      return rule;
    if (Array.isArray(rule.value) || rule.value === null)
      return rule;
    return { ...rule, value: [rule.value] };
  });

export default function Demo() {
  const [rules, setRules] = useState<FilterRule[]>([]);
  const rows = applyFilters(tasks, toQueryRules(rules));
  const columns: LabColumn<Task>[] = taskColumns.map((spec) => ({
    key: spec.key,
    header: spec.header,
    span: spec.span,
    sortable: true,
  }));
  return (
    <LabTable
      rows={rows}
      columns={columns}
      rowKey={(row) => row.title}
      toolbar={<FilterCombobox fields={fields} value={rules} onChange={setRules} />}
    />
  );
}
