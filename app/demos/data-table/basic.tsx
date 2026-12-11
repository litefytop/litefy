"use client";

import { DataTable } from "@/ui/skins";
import { taskColumns, tasks } from "./data";

/* 核心表格（不带筛选面板）：排序 + 列显隐是 data-table 自带能力；
   列头漏斗要传 `filter` 组件位才出现，见数据表格筛选面板那页。 */
const columns = taskColumns.map((column) => Object.assign({}, column, { filterable: false }));

export default function Demo() {
  return <DataTable data={tasks} columns={columns} rowKey={(row) => row.title} />;
}
