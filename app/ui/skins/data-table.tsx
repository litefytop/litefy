import { DataTable as DataTableHeadless, type DataTableProps } from "../components/data-table";
import { type TableClassNames } from "../components/table";
import { cn, mergeSlots } from "../utils/cn";
import { checkboxPartClasses } from "./checkbox";
import { buttonVariants } from "./button";
import { popoverClasses } from "./popover";
import { datePickerSkinProps } from "./date-picker";
import { tableClasses, tableRootClasses } from "./table";

const headCellSortClasses =
  "data-sortable:cursor-pointer data-sortable:select-none " +
  "data-sortable:hover:bg-accent data-sortable:hover:text-accent-foreground " +
  "data-drag-over:bg-accent data-drag-over:text-accent-foreground";

const headCellClasses = /* @__PURE__ */ cn(
  "h-control border-0 px-3 text-left text-sm/5 control-label",
  "data-[align=right]:text-right data-[align=center]:text-center",
  headCellSortClasses,
);

const sortIconClasses = "shrink-0 size-3.5 text-inherit";

const dragHandleClasses =
  "shrink-0 cursor-pointer border-0 bg-transparent p-0 text-inherit opacity-60 " +
  "motion-frame hover:opacity-100 data-[grabbed]:opacity-100 " +
  "focus-visible:focus-ring [&_svg]:size-3.5";

const filterButtonClasses =
  "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent p-0 text-inherit " +
  "opacity-60 motion-frame hover:opacity-100 focus-visible:focus-ring [&_svg]:size-3.5 " +
  "data-[filtered]:opacity-100 data-[filtered]:text-foreground data-[sorted]:opacity-100 data-[sorted]:text-foreground " +
  "data-[open]:opacity-100 data-[open]:text-foreground";

const filterPanelClasses = /* @__PURE__ */ cn(
  popoverClasses.content,
  "w-72 space-y-2 p-[var(--radius-md)]",
);

const sortGroupClasses = "flex flex-col gap-y-2";

const sortOptionClasses =
  "relative flex w-full cursor-pointer items-center rounded-sm border-0 bg-transparent py-1.5 pe-2 ps-7 text-left text-sm text-foreground " +
  "before:absolute before:start-2.5 before:top-1/2 before:size-3.5 before:-translate-y-1/2 before:rounded-full before:border-hair before:border-current before:opacity-40 " +
  "motion-frame hover:bg-accent hover:text-accent-foreground focus-visible:focus-ring " +
  "data-[checked]:font-strong data-[checked]:before:opacity-100 data-[checked]:before:bg-current";

const panelTabsClasses = "grid grid-cols-2 gap-0.5 rounded-md bg-muted p-0.5";

const panelTabClasses =
  "h-8 cursor-pointer rounded-sm border-0 bg-transparent px-2 text-sm text-muted-foreground " +
  "motion-frame hover:text-foreground focus-visible:focus-ring " +
  "data-[checked]:bg-background data-[checked]:font-strong data-[checked]:text-foreground data-[checked]:shadow-frame";

const panelBodyClasses = "space-y-2";

const sequenceListClasses = "flex max-h-48 flex-col gap-y-0.5 overflow-y-auto";

const sequenceRowClasses =
  "flex min-h-0 cursor-grab items-center gap-x-2 rounded-sm px-2 py-1.5 text-sm text-foreground " +
  "motion-frame hover:bg-accent hover:text-accent-foreground " +
  "data-[drag-over]:bg-accent data-[drag-over]:text-accent-foreground " +
  "data-[grabbed]:bg-accent data-[grabbed]:font-strong data-[grabbed]:text-accent-foreground";

const panelInputClasses =
  "h-9 w-full min-w-0 rounded-md border-hair border-border bg-background px-3 text-sm text-foreground shadow-frame " +
  "motion-frame placeholder:text-muted-foreground focus-visible:focus-ring";

const valueSearchClasses = "border-b-hair border-border pb-2";

const valueListClasses = "flex max-h-48 flex-col overflow-y-auto border-b-hair border-border pb-2";

const valueRowClasses =
  "flex min-h-0 cursor-pointer items-center gap-x-2 rounded-sm px-2 py-1.5 text-sm text-foreground " +
  "motion-frame hover:bg-accent hover:text-accent-foreground has-[:checked]:font-strong";

const conditionRowClasses = "grid grid-cols-2 gap-2 border-b-hair border-border pb-2";

const panelFooterClasses =
  "flex justify-end pt-1 " +
  "[&_[data-variant=text]]:min-h-0 [&_[data-variant=text]]:h-8 [&_[data-variant=text]]:cursor-pointer [&_[data-variant=text]]:rounded-sm " +
  "[&_[data-variant=text]]:border-0 [&_[data-variant=text]]:bg-transparent [&_[data-variant=text]]:px-2 [&_[data-variant=text]]:text-sm [&_[data-variant=text]]:text-muted-foreground " +
  "[&_[data-variant=text]]:hover:text-foreground [&_[data-variant=text]]:focus-visible:focus-ring";

const toolbarClasses = "flex items-center justify-between gap-2 px-0.5 pb-2";

const columnsButtonClasses = /* @__PURE__ */ cn(buttonVariants.outline, "h-8 px-2.5 text-sm");

const columnsPanelClasses = /* @__PURE__ */ cn(
  popoverClasses.content,
  "w-44 p-[var(--radius-md)]",
);

/* 以 tableClasses（共享观感正本，skins/table.tsx）为基叠加数据操作槽 */
const dataTableClasses: TableClassNames = {
  ...tableClasses,
  headCell: headCellClasses,
  sortIcon: sortIconClasses,
  dragHandle: dragHandleClasses,
  filterButton: filterButtonClasses,
  filterPanel: filterPanelClasses,
  panelTabs: panelTabsClasses,
  panelTab: panelTabClasses,
  panelBody: panelBodyClasses,
  sortGroup: sortGroupClasses,
  sortOption: sortOptionClasses,
  sequenceList: sequenceListClasses,
  sequenceRow: sequenceRowClasses,
  panelInput: panelInputClasses,
  valueSearch: valueSearchClasses,
  valueList: valueListClasses,
  valueRow: valueRowClasses,
  conditionRow: conditionRowClasses,
  panelFooter: panelFooterClasses,
  toolbar: toolbarClasses,
  columnsButton: columnsButtonClasses,
  columnsPanel: columnsPanelClasses,
};

function dataTableSkinClassNames(classNames?: TableClassNames): TableClassNames {
  return {
    ...mergeSlots(dataTableClasses, classNames),
    checkbox: mergeSlots(checkboxPartClasses, classNames?.checkbox),
    date: {
      className: classNames?.date?.className,
      classNames: datePickerSkinProps({
        classNames: classNames?.date?.classNames,
      }),
    },
  };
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
