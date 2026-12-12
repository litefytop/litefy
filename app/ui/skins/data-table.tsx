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

/* 拖拽行共用状态：拖动中整行点亮，插入位用内阴影画线（不挪版） */
const dragRowStateClasses =
  "data-[dragging]:bg-accent data-[dragging]:text-accent-foreground " +
  "data-[drop=before]:shadow-[inset_0_2px_var(--color-primary)] " +
  "data-[drop=after]:shadow-[inset_0_-2px_var(--color-primary)]";

const dragHandleClasses =
  "inline-flex size-6 shrink-0 cursor-grab touch-none items-center justify-center rounded-sm typo-secondary " +
  "motion-frame hover:text-foreground active:cursor-grabbing focus-visible:focus-ring " +
  "max-sm:size-11 [&_svg]:size-3.5 [&_svg]:shrink-0";

const sequenceRowClasses = /* @__PURE__ */ cn(
  "flex min-h-7 items-center gap-x-1.5 rounded-sm px-2 text-sm text-foreground",
  "hover:bg-accent max-sm:min-h-11",
  dragRowStateClasses,
);

const valueRowClasses = dataTableValueRowClasses;

const toolbarClasses = "flex items-center gap-2 pb-2 [&>[data-toolbar-extra]]:ms-auto";

const columnsButtonClasses = buttonCompactVariants.outline;

const columnsPanelClasses = /* @__PURE__ */ cn(
  popoverClasses.content,
  "max-h-72 w-44 overflow-y-auto overscroll-contain p-1 max-sm:w-60",
);

const columnsRowClasses = /* @__PURE__ */ cn(
  "flex min-h-7 items-center gap-x-0.5 rounded-sm pe-1 hover:bg-accent max-sm:min-h-11",
  dragRowStateClasses,
);

const columnsRowLabelClasses =
  "flex min-h-0 min-w-0 flex-1 cursor-pointer items-center gap-x-2 rounded-sm px-2 py-1 text-sm text-foreground " +
  "motion-frame has-[:checked]:font-strong";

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
  dragHandle: dragHandleClasses,
  valueRow: valueRowClasses,
  toolbar: toolbarClasses,
  columnsButton: columnsButtonClasses,
  columnsPanel: columnsPanelClasses,
  columnsRow: columnsRowClasses,
  columnsRowLabel: columnsRowLabelClasses,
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
