"use client";

import { useState } from "react";
import { DataTable, FilterCombobox, type FilterRule } from "@/ui/skins";
import { ADVANCED_FIELDS, rowsWithAdvanced, taskColumns } from "./data";

/* 内置筛选（方案 A）：列头漏斗开确认式面板——文字列多值组合框、枚举列搜索 + 勾选、
   数字列选择器 + 输入条件行（大于 / 小于拼区间）、日期列区间选择器；
   工具栏外挂「列选择器 + 高级筛选」，高级筛选先落成数据再交给表格叠加列头筛选。 */
export default function Demo() {
  const [advanced, setAdvanced] = useState<FilterRule[]>([]);
  return (
    <DataTable
      data={rowsWithAdvanced(advanced)}
      columns={taskColumns}
      rowKey={(row) => row.title}
      toolbarExtra={<FilterCombobox fields={ADVANCED_FIELDS} value={advanced} onChange={setAdvanced} />}
    />
  );
}
