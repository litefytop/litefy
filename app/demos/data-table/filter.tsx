"use client";

import { useState } from "react";
import { DataTable, DataTableFilterFull, FilterCombobox, type FilterRule } from "@/ui/skins";
import { ADVANCED_FIELDS, rowsWithAdvanced, taskColumns } from "./data";

/* 列头筛选（方案 A）：面板是独立条目，靠 data-table 的 `filter` 组件位挂上——
   rich 场景挂 `DataTableFilterFull` 全量成品（日期 / 文字子能力全注入）：
   文字列多值组合框、枚举列搜索 + 勾选、数字列选择器 + 输入条件行（大于 / 小于拼区间）、
   日期列区间选择器；工具栏外挂「列选择器 + 高级筛选」，高级筛选先落成数据再交给表格叠加列头筛选。 */
export default function Demo() {
  const [advanced, setAdvanced] = useState<FilterRule[]>([]);
  return (
    <DataTable
      data={rowsWithAdvanced(advanced)}
      columns={taskColumns}
      rowKey={(row) => row.title}
      filter={DataTableFilterFull}
      toolbarExtra={<FilterCombobox fields={ADVANCED_FIELDS} value={advanced} onChange={setAdvanced} />}
    />
  );
}
