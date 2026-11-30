"use client";

import { useState } from "react";
import { usePagination } from "@/ui";
import { Button, Input, Pagination, Table } from "@/ui/skins";

interface Task {
  id: number;
  title: string;
  owner: string;
  status: "todo" | "doing" | "done";
  points: number;
}

const TASKS: Task[] = [
  { id: 1, title: "Design review", owner: "Ada", status: "doing", points: 3 },
  { id: 2, title: "API integration", owner: "Linus", status: "todo", points: 8 },
  { id: 3, title: "Write tests", owner: "Grace", status: "doing", points: 5 },
  { id: 4, title: "Release notes", owner: "Edsger", status: "done", points: 1 },
  { id: 5, title: "Fix flaky test", owner: "Ada", status: "todo", points: 2 },
  { id: 6, title: "Update docs", owner: "Linus", status: "done", points: 3 },
  { id: 7, title: "Refactor hooks", owner: "Grace", status: "doing", points: 8 },
  { id: 8, title: "Optimize bundle", owner: "Edsger", status: "todo", points: 5 },
  { id: 9, title: "Add telemetry", owner: "Ada", status: "todo", points: 3 },
  { id: 10, title: "Rotate keys", owner: "Linus", status: "done", points: 1 },
  { id: 11, title: "Patch CVE", owner: "Grace", status: "doing", points: 5 },
  { id: 12, title: "Migrate config", owner: "Edsger", status: "todo", points: 2 },
];

const PAGE_SIZE = 6;

function TaskTable({ rows, onRemove }: { rows: Task[]; onRemove: (id: number) => void }) {
  return (
    <Table
      data={rows}
      rowKey={(row) => String(row.id)}
      columns={[
        { key: "title", header: "Task", sortable: true, span: 3 },
        { key: "owner", header: "Owner", sortable: true, span: 2 },
        { key: "status", header: "Status", sortable: true, span: 2 },
        { key: "points", header: "Points", sortable: true },
        {
          key: "actions" as keyof Task & string,
          header: "Actions",
          render: (row) => (
            <Button data-variant="text" data-danger onClick={() => onRemove(row.id)}>
              Delete
            </Button>
          ),
        },
      ]}
    />
  );
}

export default function Demo() {
  const [rows, setRows] = useState(TASKS);
  const [keyword, setKeyword] = useState("");
  const [owner, setOwner] = useState("");
  const [query, setQuery] = useState({ keyword: "", owner: "" });

  const filtered = rows.filter(
    (row) =>
      row.title.toLowerCase().includes(query.keyword.trim().toLowerCase()) &&
      row.owner.toLowerCase().includes(query.owner.trim().toLowerCase()),
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pagination = usePagination({ base: 1, total: pageCount });
  const current = Math.min(pagination.index, pageCount);
  const paged = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const reset = () => {
    setKeyword("");
    setOwner("");
    setQuery({ keyword: "", owner: "" });
  };

  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-6 py-8">
        <h2 className="m-0 text-h3 font-strong">Tasks</h2>

        <form
          className="flex flex-wrap items-end gap-x-4 gap-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            setQuery({ keyword, owner });
          }}
        >
          <Input
            label="Keyword"
            labelLayout="horizontal"
            name="keyword"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="Search by title"
            className="w-56"
          />
          <Input
            label="Owner"
            labelLayout="horizontal"
            name="owner"
            value={owner}
            onChange={(event) => setOwner(event.target.value)}
            placeholder="Filter by owner"
            className="w-48"
          />
          <Button type="submit">Search</Button>
          <Button type="button" data-variant="text" onClick={reset}>
            Reset
          </Button>
        </form>

        <TaskTable
          rows={paged}
          onRemove={(id) => setRows(rows.filter((row) => row.id !== id))}
        />

        <Pagination
          page={current}
          totalPages={pageCount}
          onPageChange={pagination.goTo}
          summary={`Showing ${
            filtered.length === 0 ? 0 : (current - 1) * PAGE_SIZE + 1
          }–${Math.min(current * PAGE_SIZE, filtered.length)} of ${filtered.length} tasks`}
        />
      </main>
    </div>
  );
}
