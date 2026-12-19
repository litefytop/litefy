"use client";

import { useState } from "react";
import { DataTable, DataTableFilter, FilterCombobox, type FilterRule } from "@/ui/skins";
import { ADVANCED_FIELDS, rowsWithAdvanced, taskColumns } from "./data";

export default function Demo() {
  const [advanced, setAdvanced] = useState<FilterRule[]>([]);
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
      <div className="flex flex-wrap items-end gap-2">
        <FilterCombobox fields={ADVANCED_FIELDS} value={advanced} onChange={setAdvanced} />
      </div>
      <DataTable
        data={rowsWithAdvanced(advanced)}
        columns={taskColumns}
        rowKey={(row) => row.title}
        filter={DataTableFilter}
      />
    </div>
  );
}