"use client";

import { DataTable } from "@/ui/skins";
import { taskColumns, tasks } from "./data";

const columns = taskColumns.map((column) => Object.assign({}, column, { filterable: false }));

export default function Demo() {
  return <DataTable data={tasks} columns={columns} rowKey={(row) => row.title} />;
}
