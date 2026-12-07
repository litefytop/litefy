import { Table as TableHeadless } from "../components/table";
import type { TableProps } from "../components/table";
import { cn, mergeSlots } from "../utils/cn";
import { checkboxPartClasses } from "./checkbox";


const rootClasses = "w-full min-w-0";

const frameClasses =
  "@container overflow-x-auto overflow-y-hidden " +
  "border-frame border-border bg-background text-foreground shadow-surface";

const headClasses = "overflow-hidden";

const bodyClasses =
  "min-h-50 max-h-64 overflow-y-auto overflow-x-clip";

const baseClasses = "m-0 w-full border-collapse text-sm leading-5 tabular-nums";

const headRowClasses =
  "border-b-hair border-border bg-muted text-muted-foreground";

const headCellSortClasses =
  "data-sortable:cursor-pointer data-sortable:select-none " +
  "data-sortable:hover:bg-accent data-sortable:hover:text-accent-foreground " +
  "data-drag-over:bg-accent data-drag-over:text-accent-foreground";

const headCellClasses = /* @__PURE__ */ cn(
  "h-control border-0 px-3 text-left text-sm/5 control-label",
  "data-[align=right]:text-right data-[align=center]:text-center",
  headCellSortClasses,
);

const headLabelClasses = "inline-flex min-w-0 max-w-full items-center gap-x-1 data-[align=right]:flex-row-reverse";

const sortIconClasses = "shrink-0 size-3.5 text-inherit";

const dragHandleClasses =
  "shrink-0 cursor-pointer border-0 bg-transparent p-0 text-inherit opacity-60 " +
  "motion-frame hover:opacity-100 data-[grabbed]:opacity-100 " +
  "focus-visible:focus-ring [&_svg]:size-3.5";

const rowClasses =
  "group/table border-b-hair border-border last:border-b-0 text-foreground hover:bg-accent hover:text-accent-foreground " +
  "data-[selectable]:cursor-pointer " +
  "data-[zebra=odd]:bg-muted data-[zebra=odd]:text-muted-foreground " +
  "hover:data-[zebra=odd]:bg-accent hover:data-[zebra=odd]:text-accent-foreground";

const cellClasses =
  "h-control border-0 px-3 text-left align-middle break-words " +
  "data-[align=right]:text-right data-[align=center]:text-center";

const cellCollapseBaseClasses =
  "block w-full truncate cursor-pointer border-0 bg-transparent p-0 font-inherit leading-[inherit] text-inherit " +
  "[text-align:inherit] focus-visible:focus-ring motion-frame";
const cellCollapseClasses = /* @__PURE__ */ cn(
  cellCollapseBaseClasses,
  "data-[expanded]:cursor-default data-[expanded]:whitespace-normal data-[expanded]:break-words",
);

const emptyClasses = "border-0 px-3 py-6 text-center text-foreground";

const captionClasses =
  "py-2 text-center text-sm leading-5 control-label text-foreground";

export const tableRootClasses = rootClasses;

export const tableClasses = {
  table: baseClasses,
  col: "",
  caption: captionClasses,
  frame: frameClasses,
  head: headClasses,
  body: bodyClasses,
  headRow: headRowClasses,
  headCell: headCellClasses,
  headLabel: headLabelClasses,
  sortIcon: sortIconClasses,
  dragHandle: dragHandleClasses,
  row: rowClasses,
  cell: cellClasses,
  cellCollapse: cellCollapseClasses,
  empty: emptyClasses,
};

export const tablePartClasses = tableClasses;

export function Table<T extends object>({ className, classNames, ...props }: TableProps<T>) {
  return (
    <TableHeadless
      {...props}
      className={/* @__PURE__ */ cn(tableRootClasses, className)}
      classNames={{
        ...mergeSlots(tableClasses, classNames),
        checkbox: mergeSlots(checkboxPartClasses, classNames?.checkbox),
      }}
    />
  );
}
