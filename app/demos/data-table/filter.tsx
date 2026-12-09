"use client";

import { useState } from "react";
import { Button, DataTable, type FilterRule } from "@/ui/skins";

interface Task {
  title: string;
  owner: string;
  status: "Todo" | "Doing" | "Done";
  priority: "High" | "Medium" | "Low";
  points: number;
  dueDate: string;
}

const tasks: Task[] = [
  { title: "Design review", owner: "Ada", status: "Doing", priority: "High", points: 8, dueDate: "2026-01-05" },
  { title: "API integration", owner: "Linus", status: "Todo", priority: "Medium", points: 5, dueDate: "2026-01-12" },
  { title: "Write tests", owner: "Grace", status: "Doing", priority: "Low", points: 3, dueDate: "2026-01-09" },
  { title: "Release notes", owner: "Edsger", status: "Done", priority: "Low", points: 1, dueDate: "2025-12-28" },
  { title: "Fix flaky test", owner: "Ada", status: "Todo", priority: "High", points: 5, dueDate: "2026-01-15" },
  { title: "Update docs", owner: "Linus", status: "Done", priority: "Medium", points: 2, dueDate: "2025-12-30" },
  { title: "Refactor hooks", owner: "Grace", status: "Doing", priority: "High", points: 8, dueDate: "2026-01-20" },
  { title: "Optimize bundle", owner: "Edsger", status: "Todo", priority: "Low", points: 3, dueDate: "2026-01-22" },
];

function renderPriority(row: Task) {
  return (
    <span
      className={
        row.priority === "High"
          ? "font-medium text-destructive-independent group-hover/table:text-inherit"
          : row.priority === "Medium"
            ? "text-warning-independent"
            : "text-foreground"
      }
    >
      {row.priority}
    </span>
  );
}

export default function Demo() {
  const [rules, setRules] = useState<FilterRule[]>([]);
  return (
    <DataTable
      toolbar
      toolbarExtra={
        <Button data-variant="text" disabled={rules.length === 0} onClick={() => setRules([])}>
          Clear all
        </Button>
      }
      data={tasks}
      rowKey={(row) => row.title}
      filters={rules}
      onFiltersChange={setRules}
      columns={[
        { key: "title", header: "Task", sortable: true, span: 3 },
        { key: "owner", header: "Owner", filterType: "text", span: 2 },
        { key: "status", header: "Status", filterType: "enum", options: ["Todo", "Doing", "Done"], sortable: true, span: 2 },
        { key: "priority", header: "Priority", filterType: "enum", options: ["High", "Medium", "Low"], sortable: true, span: 2, render: renderPriority },
        { key: "points", header: "Points", filterType: "number", sortable: true },
        { key: "dueDate", header: "Due date", filterType: "date", sortable: true },
      ]}
    />
  );
}
