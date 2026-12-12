"use client";

import { useState } from "react";
import { Button, SwipeActions } from "@/ui/skins";

const ROWS = [
  { id: "notes", title: "Design review notes", subtitle: "Edited 2 min ago", meta: "9:41" },
  { id: "flight", title: "Flight to Lisbon", subtitle: "Gate changes to B12", meta: "Tue" },
  { id: "invoice", title: "Invoice #1042", subtitle: "Due in 3 days", meta: "$1,280" },
];

const ACTIONS = {
  destructive: { label: "Delete" },
  primary: { label: "Archive", dismiss: true },
};

const ROW_HEIGHT = 64;

export default function Demo() {
  const [rows, setRows] = useState(ROWS);
  const [returning, setReturning] = useState<string[]>([]);

  const remove = (id: string) => setRows((current) => current.filter((row) => row.id !== id));
  const reset = () => {
    setRows(ROWS);
    setReturning(ROWS.map((row) => row.id));
  };

  return (
    <div className="mx-auto flex w-full flex-col items-center">
      {rows.map((row) => (
        <SwipeActions
          key={row.id}
          enter={returning.includes(row.id)}
          destructive={ACTIONS.destructive}
          primary={ACTIONS.primary}
          label={row.title}
          height={ROW_HEIGHT}
          onCommit={() => remove(row.id)}
          className="mb-2"
        >
          <div className="flex min-w-0 flex-1 items-center gap-x-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm leading-5 font-field text-foreground">{row.title}</p>
              <p className="truncate text-sm leading-5 text-foreground">{row.subtitle}</p>
            </div>
            <span className="shrink-0 text-sm leading-5 text-foreground">{row.meta}</span>
          </div>
        </SwipeActions>
      ))}
      <Button
        data-variant="outline"
        size="compact"
        className="mt-4"
        onClick={reset}
        disabled={rows.length === ROWS.length}
      >
        Reset
      </Button>
    </div>
  );
}
