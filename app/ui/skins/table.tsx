import { Table as TableHeadless, type TableClassNames, type TableProps } from "../components/table";
import { cn, mergeSlots } from "../utils/cn";
import { checkboxPartClasses } from "./checkbox";
import { ellipsisPartClasses } from "./ellipsis";

const rootClasses = "w-full min-w-0";

const frameClasses =
  "@container overflow-x-auto overflow-y-hidden " +
  "border-frame border-border bg-background text-foreground shadow-surface";

const headClasses = "overflow-hidden";

const bodyClasses =
  "min-h-50 max-h-[450px] overflow-y-auto overflow-x-clip";

const baseClasses = "m-0 w-full border-collapse text-sm leading-5 tabular-nums";

const headRowClasses =
  "border-b-hair border-border bg-muted text-muted-fg";

// 表格行高固定值，不走令牌：虚拟滚动按骨架 DEFAULT_ROW_HEIGHT（45）的像素行距舖占位行，
// 皮肤行高必须与它一致，改行高要两处同步。
const headCellClasses =
  "h-[45px] border-0 px-3 text-left text-sm/5 font-label tracking-label case-label " +
  "data-[align=right]:text-right data-[align=center]:text-center";

const headContentClasses =
  "flex min-w-0 items-center gap-x-1 " +
  "data-[align=right]:flex-row-reverse data-[align=right]:justify-start data-[align=center]:justify-center";

const headLabelClasses = "whitespace-nowrap";

const rowClasses =
  "group/table border-b-hair border-border last:border-b-0 text-foreground hover:bg-accent hover:text-accent-fg " +
  "data-[selectable]:cursor-pointer " +
  "data-[zebra=odd]:bg-muted data-[zebra=odd]:text-muted-fg " +
  "hover:data-[zebra=odd]:bg-accent hover:data-[zebra=odd]:text-accent-fg";

const cellClasses =
  "h-[45px] border-0 px-3 text-left align-middle break-words " +
  "data-[align=right]:text-right data-[align=center]:text-center";

const emptyClasses = "border-0 px-3 py-6 text-center text-foreground";

const captionClasses =
  "py-2 text-center text-sm leading-5 font-label tracking-label case-label text-foreground";

const selectionClasses = "size-4 shrink-0 cursor-pointer accent-primary";

export const tableRootClasses = rootClasses;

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
  selection: selectionClasses,
  ellipsis: ellipsisPartClasses,
  empty: emptyClasses,
};

function tableSkinClassNames(classNames?: TableClassNames): TableClassNames {
  const { checkbox: _checkbox, ellipsis: _ellipsis, ...rest } = classNames ?? {};
  const slots = mergeSlots(tableClasses, rest);
  return {
    ...slots,
    checkbox: mergeSlots(checkboxPartClasses, classNames?.checkbox),
    ellipsis: mergeSlots(ellipsisPartClasses, classNames?.ellipsis),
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
