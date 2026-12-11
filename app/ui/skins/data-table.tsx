import { DataTable as DataTableHeadless } from "../components/data-table";
import type { DataTableProps } from "../components/data-table";
import type { TableClassNames } from "../components/table";
import { cn, mergeSlots } from "../utils/cn";
import { checkboxCompactPartClasses } from "./checkbox";
import { buttonCompactVariants } from "./button";
import { dataTableHeadButtonClasses, dataTableValueRowClasses } from "./data-table-chrome";
import { popoverClasses } from "./popover";
import { tableClasses, tableRootClasses } from "./table";

/* 两行表头：标题行 + 操作行；头格不再定高，由两行内容撑开 */
const headCellClasses = /* @__PURE__ */ cn(
  "border-0 px-3 py-1 text-left text-sm/5 control-label",
  "data-[align=right]:text-right data-[align=center]:text-center",
  "data-sortable:cursor-pointer data-sortable:select-none",
  "data-sortable:hover:bg-accent data-sortable:hover:text-accent-foreground",
);

const headContentClasses = "flex min-w-0 flex-col items-start gap-y-0.5";

const headActionsClasses = "flex items-center gap-x-0.5";

const sortGroupClasses = "flex items-center justify-end gap-x-1 border-b-hair border-border pb-2";

const sequenceListClasses = "flex max-h-52 flex-col overflow-y-auto p-1";

const sequenceRowClasses =
  "flex h-7 w-full min-w-0 cursor-grab select-none items-center gap-x-1.5 rounded-sm px-2 text-sm text-foreground " +
  "hover:bg-accent hover:text-accent-foreground active:cursor-grabbing " +
  "[&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-muted-foreground";

const valueRowClasses = dataTableValueRowClasses;

const toolbarClasses = "flex items-center gap-2 pb-2 [&>[data-toolbar-extra]]:ms-auto";

const columnsButtonClasses = buttonCompactVariants.outline;

const columnsPanelClasses = /* @__PURE__ */ cn(popoverClasses.content, "w-44 p-1");

/* 核心表只有排序与列显隐两套浮层；筛选面板是独立条目（skins/data-table-filter.tsx），
   这里不再引 date-picker / multi-combobox / checkbox 紧凑槽，按需闭包因此砍掉一截。 */
const dataTableClasses: TableClassNames = {
  ...tableClasses,
  headCell: headCellClasses,
  headContent: headContentClasses,
  headActions: headActionsClasses,
  filterButton: dataTableHeadButtonClasses,
  sortGroup: sortGroupClasses,
  sequenceList: sequenceListClasses,
  sequenceRow: sequenceRowClasses,
  valueRow: valueRowClasses,
  toolbar: toolbarClasses,
  columnsButton: columnsButtonClasses,
  columnsPanel: columnsPanelClasses,
};

function dataTableSkinClassNames(classNames?: TableClassNames): TableClassNames {
  const { checkbox: _checkbox, ...slots } = mergeSlots(dataTableClasses, classNames);
  return {
    ...slots,
    checkbox: mergeSlots(checkboxCompactPartClasses, classNames?.checkbox),
  } as TableClassNames;
}

export function DataTable<T extends object>({ className, classNames, ...props }: DataTableProps<T>) {
  return (
    <DataTableHeadless
      {...props}
      className={/* @__PURE__ */ cn(tableRootClasses, className)}
      classNames={dataTableSkinClassNames(classNames)}
    />
  );
}
