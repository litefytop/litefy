import { Table as TableHeadless, type TableClassNames, type TableProps } from "../components/table";
import { cn, mergeSlots } from "../utils/cn";
import { checkboxPartClasses } from "./checkbox";
import { buttonVariants } from "./button";
import { popoverClasses } from "./popover";
import { datePickerSkinProps } from "./date-picker";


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

const filterButtonClasses =
  "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent p-0 text-inherit " +
  "opacity-60 motion-frame hover:opacity-100 focus-visible:focus-ring [&_svg]:size-3.5 " +
  "data-[filtered]:opacity-100 data-[filtered]:text-foreground data-[open]:opacity-100 data-[open]:text-foreground";

const filterPanelClasses = /* @__PURE__ */ cn(
  popoverClasses.content,
  "w-72 space-y-2 p-[var(--radius-md)]",
);

const sortGroupClasses = "flex flex-col gap-y-0.5 border-b-hair border-border pb-2";

const sortOptionClasses =
  "flex w-full cursor-pointer items-center gap-x-2 rounded-sm border-0 bg-transparent px-2 py-1.5 text-left text-sm text-foreground " +
  "motion-frame hover:bg-accent hover:text-accent-foreground focus-visible:focus-ring " +
  "data-[checked]:font-strong [&_svg]:size-3.5";

const panelInputClasses =
  "h-9 w-full min-w-0 rounded-md border-hair border-border bg-background px-3 text-sm text-foreground shadow-frame " +
  "motion-frame placeholder:text-muted-foreground focus-visible:focus-ring";

const valueSearchClasses = "border-b-hair border-border pb-2";

const valueListClasses = "flex max-h-48 flex-col overflow-y-auto border-b-hair border-border pb-2";

const valueRowClasses =
  "flex cursor-pointer items-center gap-x-2 rounded-sm px-2 py-1.5 text-sm text-foreground " +
  "motion-frame hover:bg-accent hover:text-accent-foreground data-[checked]:font-strong";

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

export const tableClasses: TableClassNames = {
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
  filterButton: filterButtonClasses,
  filterPanel: filterPanelClasses,
  sortGroup: sortGroupClasses,
  sortOption: sortOptionClasses,
  panelInput: panelInputClasses,
  valueSearch: valueSearchClasses,
  valueList: valueListClasses,
  valueRow: valueRowClasses,
  conditionRow: conditionRowClasses,
  panelFooter: panelFooterClasses,
  toolbar: toolbarClasses,
  columnsButton: columnsButtonClasses,
  columnsPanel: columnsPanelClasses,
  date: { classNames: datePickerSkinProps() },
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
        date: {
          className: classNames?.date?.className,
          classNames: datePickerSkinProps({
            classNames: classNames?.date?.classNames,
          }),
        },
      }}
    />
  );
}
