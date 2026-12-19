import { DataTable as DataTableHeadless } from "../components/data-table";
import type { DataTableProps } from "../components/data-table";
import type { TableClassNames } from "../components/table";
import { cn, mergeSlots } from "../utils/cn";
import { checkboxPartClasses } from "./checkbox";
import { ellipsisPartClasses } from "./ellipsis";
import { buttonVariants } from "./button";
import { popoverClasses } from "./popover";
import { tableClasses, tableRootClasses } from "./table";

const dataTableHeadButtonClasses = /* @__PURE__ */ cn(
  "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent p-0 text-inherit",
  "opacity-60 motion-frame hover:opacity-100 focus-visible:focus-ring [&_svg]:size-3.5",
  "data-[filtered]:opacity-100 data-[filtered]:text-foreground data-[sorted]:opacity-100 data-[sorted]:text-foreground",
  "data-[open]:opacity-100 data-[open]:text-foreground",
);
const dataTableValueRowClasses =
  "flex min-h-0 cursor-pointer items-center gap-x-2 rounded-sm px-2 py-1 text-sm text-foreground " +
  "motion-frame hover:bg-accent hover:text-accent-fg has-[:checked]:font-strong";

const headCellClasses = /* @__PURE__ */ cn(
  "border-0 px-3 py-1 text-left text-sm/5 control-label",
  "data-[align=right]:text-right data-[align=center]:text-center",
  "data-sortable:cursor-pointer data-sortable:select-none",
  "data-sortable:hover:bg-accent data-sortable:hover:text-accent-fg",
);

const headContentClasses = "flex min-w-0 flex-wrap items-center gap-x-1 gap-y-0.5";

const headActionsClasses = "flex shrink-0 items-center gap-x-0.5 data-[head-break]:basis-full";

const sortGroupClasses = "flex items-center justify-end gap-x-1 border-b-hair border-border pb-2";

const sortButtonClasses = /* @__PURE__ */ cn(buttonVariants.text, "pure-icon", "shrink-0");

const sequenceListClasses = "flex max-h-52 flex-col overflow-y-auto p-1";

const dragRowStateClasses =
  "data-[dragging]:bg-accent data-[dragging]:text-accent-fg " +
  "data-[drop=before]:shadow-[inset_0_2px_var(--color-primary)] " +
  "data-[drop=after]:shadow-[inset_0_-2px_var(--color-primary)]";

const dragHandleClasses =
  "inline-flex size-control shrink-0 cursor-grab touch-none items-center justify-center rounded-md typo-secondary " +
  "motion-frame hover:text-foreground active:cursor-grabbing focus-visible:focus-ring " +
  "[&_svg]:size-4 [&_svg]:shrink-0";

const sequenceRowClasses = /* @__PURE__ */ cn(
  "flex min-h-control select-none cursor-grab items-center gap-x-2 rounded-md px-2 text-sm text-foreground",
  "hover:bg-accent",
  dragRowStateClasses,
);

const valueRowClasses = dataTableValueRowClasses;

const toolbarClasses = "density-compact flex flex-wrap items-center gap-2 pb-2 [&>[data-toolbar-extra]]:ms-auto [&>[data-toolbar-extra]]:min-w-0 [&>[data-toolbar-extra]]:max-w-full";

const columnsButtonClasses = buttonVariants.outline;

const columnsPanelClasses = /* @__PURE__ */ cn(
  popoverClasses.content,
  "max-h-72 w-56 overflow-y-auto overscroll-contain p-1",
);

const columnsRowClasses = /* @__PURE__ */ cn(
  "flex min-h-control items-center gap-x-1 rounded-md pe-1 hover:bg-accent",
  dragRowStateClasses,
);

const columnsRowLabelClasses =
  "flex min-h-control min-w-0 flex-1 cursor-pointer items-center gap-x-2 rounded-md px-2 py-1 text-sm text-foreground " +
  "motion-frame has-[:checked]:font-strong";

const dataTableClasses: TableClassNames = {
  ...tableClasses,
  headCell: headCellClasses,
  headContent: headContentClasses,
  headActions: headActionsClasses,
  filterButton: dataTableHeadButtonClasses,
  sortGroup: sortGroupClasses,
  sortButton: sortButtonClasses,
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
  const { checkbox: _checkbox, ellipsis: _ellipsis, ...rest } = classNames ?? {};
  const slots = mergeSlots(dataTableClasses, rest);
  return {
    ...slots,
    checkbox: mergeSlots(checkboxPartClasses, classNames?.checkbox),
    ellipsis: mergeSlots(ellipsisPartClasses, classNames?.ellipsis),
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
