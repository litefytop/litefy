import { createDataTableFilter } from "./data-table-filter";
import { DataTableFilterDateSlot } from "./data-table-filter-date";
import { DataTableFilterTextSlot } from "./data-table-filter-text";

/* 全量成品：工厂绑定日期 / 文字两槽——等效拆分前的完整面板；只要枚举与数字筛选
   就用核心 DataTableFilter，不付两个子能力的闭包体积。 */
export const DataTableFilterFull = /* @__PURE__ */ createDataTableFilter({
  date: DataTableFilterDateSlot,
  text: DataTableFilterTextSlot,
});
