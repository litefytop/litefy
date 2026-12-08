"use client";

import { useState } from "react";
import { Filter, Table, type FilterFieldConfig, type FilterRule } from "@/ui/skins";
import { ArrowUpDown, Calendar, CircleCheck, Sparkles } from "@/components/icons";

interface Task {
  title: string;
  owner: string;
  status: "todo" | "doing" | "done";
  priority: "high" | "medium" | "low";
  points: number;
  dueDate: string;
}

const FIELDS: FilterFieldConfig[] = [
  { name: "title", label: "Task", type: "text" },
  { name: "owner", label: "Owner", type: "text" },
  {
    name: "status",
    label: "Status",
    type: "enum",
    icon: <CircleCheck aria-hidden />,
    options: [
      { label: "Todo", value: "todo" },
      { label: "Doing", value: "doing" },
      { label: "Done", value: "done" },
    ],
  },
  {
    name: "points",
    label: "Points",
    type: "number",
    icon: <ArrowUpDown aria-hidden />,
    max: 13,
  },
  {
    name: "dueDate",
    label: "Due date",
    type: "date",
    icon: <Calendar aria-hidden />,
  },
  {
    name: "priority",
    label: "Priority",
    type: "enum",
    icon: <Sparkles aria-hidden />,
    options: [
      { label: "Low", value: "low" },
      { label: "Medium", value: "medium" },
      { label: "High", value: "high" },
    ],
  },
];

const tasks: Task[] = [
  { title: "Design review", owner: "Ada", status: "doing", priority: "high", points: 8, dueDate: "2026-01-05" },
  { title: "API integration", owner: "Linus", status: "todo", priority: "medium", points: 5, dueDate: "2026-01-12" },
  { title: "Write tests", owner: "Grace", status: "doing", priority: "low", points: 3, dueDate: "2026-01-09" },
  { title: "Release notes", owner: "Edsger", status: "done", priority: "low", points: 1, dueDate: "2025-12-28" },
  { title: "Fix flaky test", owner: "Ada", status: "todo", priority: "high", points: 5, dueDate: "2026-01-15" },
  { title: "Update docs", owner: "Linus", status: "done", priority: "medium", points: 2, dueDate: "2025-12-30" },
  { title: "Refactor hooks", owner: "Grace", status: "doing", priority: "high", points: 8, dueDate: "2026-01-20" },
  { title: "Optimize bundle", owner: "Edsger", status: "todo", priority: "low", points: 3, dueDate: "2026-01-22" },
];

export default function Demo() {
  const [rules, setRules] = useState<FilterRule[]>([]);
  return (
    <Table
      caption="Sprint tasks"
      toolbar
      toolbarExtra={<Filter fields={FIELDS} value={rules} onChange={setRules} />}
      data={tasks}
      rowKey={(row) => row.title}
      filters={rules}
      onFiltersChange={setRules}
      columns={[
        { key: "title", header: "Task", sortable: true, span: 3 },
        { key: "owner", header: "Owner", filterType: "text", span: 2 },
        {
          key: "status",
          header: "Status",
          filterType: "enum",
          sortable: true,
          span: 2,
        },
        {
          key: "priority",
          header: "Priority",
          filterType: "enum",
          sortable: true,
          span: 2,
        },
        { key: "points", header: "Points", filterType: "number", sortable: true },
        { key: "dueDate", header: "Due date", filterType: "date", sortable: true },
      ]}
    />
  );
}
