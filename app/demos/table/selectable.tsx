"use client";

import { useState } from "react";
import { Table } from "@/ui/skins";

interface Task {
  title: string;
  owner: string;
  priority: "high" | "medium" | "low";
  points: number;
}

const titles = [
  "Design review", "API integration", "Write tests", "Release notes",
  "Fix flaky test", "Update docs", "Refactor hooks", "Optimize bundle",
  "Add telemetry", "Rotate keys", "Patch CVE", "Migrate config",
];
const owners = ["Ada", "Linus", "Grace", "Edsger"];
const priorities = ["high", "medium", "low"] as const;
const points = [3, 8, 5, 1, 2, 3, 8, 5, 3, 1, 5, 2];

const tasks: Task[] = titles.slice(0, 5).map((title, i) => ({
  title,
  owner: owners[i % owners.length],
  priority: priorities[i % priorities.length],
  points: points[i],
}));

export default function Demo() {
  const [selectedKeys, setSelectedKeys] = useState<string[]>(["API integration"]);
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <Table
        selectable
        selectedKeys={selectedKeys}
        onSelectionChange={setSelectedKeys}
        data={tasks}
        rowKey={(row) => row.title}
        columns={[
          { key: "title", header: "Task", span: 3 },
          { key: "owner", header: "Owner", span: 2 },
          { key: "priority", header: "Priority", span: 2 },
          { key: "points", header: "Points" },
        ]}
      />
      <p className="m-0 text-sm font-field typo-secondary">{selectedKeys.length} selected</p>
    </div>
  );
}