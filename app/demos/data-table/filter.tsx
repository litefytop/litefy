"use client";

import { useState } from "react";
import { DataTable, DataTableFilter, FilterCombobox, type FilterRule } from "@/ui/skins";
import { ADVANCED_FIELDS, rowsWithAdvanced, taskColumns } from "./data";

export default function Demo() {
  const [advanced, setAdvanced] = useState<FilterRule[]>([]);
  return (
    <DataTable
      data={rowsWithAdvanced(advanced)}
      columns={taskColumns}
      rowKey={(row) => row.title}
      filter={DataTableFilter}
      toolbarExtra={<FilterCombobox fields={ADVANCED_FIELDS} value={advanced} onChange={setAdvanced} />}
    />
  );
}
