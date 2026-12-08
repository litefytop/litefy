"use client";

import * as React from "react";
import { DataTable } from "@/ui/skins";

interface Task {
  title: string;
  owner: string;
  points: number;
}

const titles = [
  "Design review", "API integration", "Write tests", "Release notes",
  "Fix flaky test", "Update docs", "Refactor hooks", "Optimize bundle",
];
const owners = ["Ada", "Linus", "Grace", "Edsger"];
const points = [3, 8, 5, 1, 2, 3, 8, 5];

const tasks: Task[] = titles.slice(0, 5).map((title, i) => ({
  title,
  owner: owners[i % owners.length],
  points: points[i],
}));

export default function Demo() {
  const [order, setOrder] = React.useState<string[]>(["title", "owner", "points"]);

  return (
    <DataTable
      columnDrag
      columnOrder={order}
      onColumnsChange={setOrder}
      data={tasks}
      rowKey={(row) => row.title}
      columns={[
        { key: "title", header: "Task", filterable: false, span: 3 },
        { key: "owner", header: "Owner", filterable: false },
        { key: "points", header: "Points", filterable: false },
      ]}
    />
  );
}
