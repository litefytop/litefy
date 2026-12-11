"use client";

import { DataTable, DataTableFilter } from "@/ui/skins";
import { tasks, taskColumns } from "../data-table/data";

/* 瘦身用法（子能力按需注入）：不绑 date / text 子能力——只把枚举与数字列留 filterable，
   核心面板闭包不含 DatePicker 与 MultiCombobox，不用子能力的页面不付那份体积。 */
const liteColumns = taskColumns.map((column) =>
  Object.assign({}, column, {
    filterable: column.filterType === "enum" || column.filterType === "number",
  }),
);

export default function Demo() {
  return (
    <DataTable
      data={tasks}
      columns={liteColumns}
      rowKey={(row) => row.title}
      filter={DataTableFilter}
    />
  );
}
