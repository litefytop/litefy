"use client";

import { useState } from "react";
import { ListBox } from "@/ui/skins";

interface Task {
  id: number;
  title: string;
  owner: string;
  status: string;
}

const tasks: Task[] = [
  { id: 1, title: "Design review", owner: "Alice", status: "To do" },
  { id: 2, title: "Write tests", owner: "Bob", status: "To do" },
  { id: 3, title: "API integration", owner: "Carol", status: "In progress" },
  { id: 4, title: "Deploy", owner: "Dave", status: "In progress" },
  { id: 5, title: "Release notes", owner: "Erin", status: "Done" },
];

export default function ListBoxBasicDemo() {
  const [selectedId, setSelectedId] = useState<number>(1);
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-2">
      <ListBox
        aria-label="Tasks"
        items={tasks}
        getKey={(task) => task.id}
        getGroup={(task) => task.status}
        renderGroupHeader={(group) => group}
        empty={<div>No data</div>}
        onSelect={(task) => setSelectedId(task.id)}
        renderItem={(task) => (
          <div className="flex flex-wrap gap-2" data-selected={task.id === selectedId || undefined}>
            <span className={task.id === selectedId ? "font-strong" : undefined}>{task.title}</span>
            <span className="ms-auto">{task.owner}</span>
          </div>
        )}
      />
      <p className="text-xs typo-secondary">
        Click a row to select. Keyboard: Tab into the list, then ↑ / ↓ to move the highlight and Enter to select.
      </p>
    </div>
  );
}
