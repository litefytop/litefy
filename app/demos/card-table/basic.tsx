"use client";

import { CardTable } from "@/ui/skins";

interface Task {
  title: string;
  owner: string;
  priority: "high" | "medium" | "low";
}

const tasks: Task[] = [
  { title: "Design review", owner: "Ada", priority: "high" },
  { title: "API integration", owner: "Linus", priority: "medium" },
  { title: "Write tests", owner: "Grace", priority: "low" },
];

function renderPriority(row: Task) {
  return (
    <span
      className={
        row.priority === "high"
          ? "font-medium text-danger-independent"
          : row.priority === "medium"
            ? "text-warning-independent"
            : "text-foreground"
      }
    >
      {row.priority}
    </span>
  );
}

export default function Demo() {
  return (
    <CardTable
      data={tasks}
      rowKey={(row) => row.title}
      fields={[
        { key: "title", header: "Task", primary: true },
        { key: "owner", header: "Owner" },
        { key: "priority", header: "Priority", render: renderPriority },
      ]}
    />
  );
}
