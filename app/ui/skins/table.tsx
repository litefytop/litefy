import { Table as TableHeadless, type TableClassNames, type TableProps } from "../components/table";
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

const headCellClasses =
  "h-control border-0 px-3 text-left text-sm/5 control-label " +
  "data-[align=right]:text-right data-[align=center]:text-center";

const headContentClasses =
  "flex min-w-0 items-center gap-x-1 " +
  "data-[align=right]:flex-row-reverse data-[align=right]:justify-start data-[align=center]:justify-center";

const headLabelClasses = "min-w-0 truncate";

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

/* 共享观感正本：仅 Table 展示槽；数据操作槽（sortIcon/dragHandle/filterButton/…）在 skins/data-table.tsx 叠加 */
export const tableClasses: TableClassNames = {
  table: baseClasses,
  col: "",
  caption: captionClasses,
  frame: frameClasses,
  head: headClasses,
  headContent: headContentClasses,
  body: bodyClasses,
  headRow: headRowClasses,
  headCell: headCellClasses,
  headLabel: headLabelClasses,
  row: rowClasses,
  cell: cellClasses,
  cellCollapse: cellCollapseClasses,
  empty: emptyClasses,
};

function tableSkinClassNames(classNames?: TableClassNames): TableClassNames {
  /* mergeSlots 把每个槽折成字符串，date 控制槽不属 Table——丢弃后重挂 checkbox */
  const { date: _date, checkbox: _checkbox, ...slots } = mergeSlots(tableClasses, classNames);
  return {
    ...slots,
    checkbox: mergeSlots(checkboxPartClasses, classNames?.checkbox),
  } as TableClassNames;
}

export function Table<T extends object>({ className, classNames, ...props }: TableProps<T>) {
  return (
    <TableHeadless
      {...props}
      className={/* @__PURE__ */ cn(tableRootClasses, className)}
      classNames={tableSkinClassNames(classNames)}
    />
  );
}
