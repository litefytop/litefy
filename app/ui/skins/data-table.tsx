import { DataTable as DataTableHeadless } from "../components/data-table";
import type { DataTableProps } from "../components/data-table";
import type { TableClassNames } from "../components/table";
import { cn, mergeSlots } from "../utils/cn";
import { checkboxCompactPartClasses } from "./checkbox";
import { buttonCompactVariants } from "./button";
import { popoverClasses } from "./popover";
import { datePickerSkinProps } from "./date-picker";
import { multiComboboxClassNames } from "./multi-combobox";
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

const headButtonClasses =
  "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent p-0 text-inherit " +
  "opacity-60 motion-frame hover:opacity-100 focus-visible:focus-ring [&_svg]:size-3.5 " +
  "data-[filtered]:opacity-100 data-[filtered]:text-foreground data-[sorted]:opacity-100 data-[sorted]:text-foreground " +
  "data-[open]:opacity-100 data-[open]:text-foreground";

/* 面板紧凑档：无圆角 + 28px 双令牌（与紧凑按钮齐高），令牌不外溢 */
const filterPanelClasses = /* @__PURE__ */ cn(
  popoverClasses.content,
  "w-72 space-y-2 rounded-none p-2 [--height-control:1.75rem] [--height-field:1.75rem]",
);

const sortGroupClasses = "flex items-center justify-end gap-x-1 border-b-hair border-border pb-2";

const sequenceListClasses = "flex max-h-52 flex-col overflow-y-auto p-1";

const sequenceRowClasses =
  "flex h-7 w-full min-w-0 cursor-grab select-none items-center gap-x-1.5 rounded-sm px-2 text-sm text-foreground " +
  "hover:bg-accent hover:text-accent-foreground active:cursor-grabbing " +
  "[&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-muted-foreground";

const panelInputClasses =
  "h-7 w-full min-w-0 rounded-none border-hair border-border bg-background px-2 text-sm text-foreground shadow-frame " +
  "motion-frame placeholder:text-muted-foreground focus-visible:focus-ring";

const valueSearchClasses = "border-b-hair border-border pb-2";

const valueListClasses = "flex max-h-52 flex-col overflow-y-auto pb-2";

const valueRowClasses =
  "flex min-h-0 cursor-pointer items-center gap-x-2 rounded-sm px-2 py-1 text-sm text-foreground " +
  "motion-frame hover:bg-accent hover:text-accent-foreground has-[:checked]:font-strong";

/* 数字条件行：选择器 + 输入各占一半，行尾移除钮；添加条件为文字钮（用户定 2026-12-10） */
const numberListClasses = "flex flex-col gap-y-2 border-b-hair border-border pb-2";

const numberRowClasses = "flex items-center gap-x-1.5 [&>*:not(button)]:min-w-0 [&>*:not(button)]:flex-1";

const addConditionClasses =
  "inline-flex h-7 cursor-pointer items-center justify-center gap-x-1 rounded-sm border-0 bg-transparent " +
  "px-1 text-sm text-muted-foreground motion-frame hover:text-foreground focus-visible:focus-ring [&_svg]:size-3.5";

const conditionRowClasses = "border-b-hair border-border pb-2";

const panelFooterClasses =
  "flex items-center justify-between gap-2 border-t-hair border-border pt-2 " +
  "[&>button]:inline-flex [&>button]:h-7 [&>button]:cursor-pointer [&>button]:items-center [&>button]:justify-center " +
  "[&>button]:rounded-sm [&>button]:border-hair [&>button]:border-border [&>button]:bg-background [&>button]:px-2 " +
  "[&>button]:text-sm [&>button]:text-foreground [&>button]:shadow-frame [&>button]:hover:bg-accent [&>button]:hover:text-accent-foreground " +
  "[&>button]:focus-visible:focus-ring " +
  "[&>button[data-variant=text]]:border-0 [&>button[data-variant=text]]:bg-transparent [&>button[data-variant=text]]:text-muted-foreground " +
  "[&>button[data-variant=text]]:shadow-none [&>button[data-variant=text]]:hover:text-foreground";

const toolbarClasses = "flex items-center gap-2 pb-2 [&>[data-toolbar-extra]]:ms-auto";

const columnsButtonClasses = buttonCompactVariants.outline;

const columnsPanelClasses = /* @__PURE__ */ cn(popoverClasses.content, "w-44 p-1");

const dataTableClasses: TableClassNames = {
  ...tableClasses,
  headCell: headCellClasses,
  headContent: headContentClasses,
  headActions: headActionsClasses,
  filterButton: headButtonClasses,
  filterPanel: filterPanelClasses,
  sortGroup: sortGroupClasses,
  sequenceList: sequenceListClasses,
  sequenceRow: sequenceRowClasses,
  panelInput: panelInputClasses,
  valueSearch: valueSearchClasses,
  valueList: valueListClasses,
  valueRow: valueRowClasses,
  numberList: numberListClasses,
  numberRow: numberRowClasses,
  addCondition: addConditionClasses,
  conditionRow: conditionRowClasses,
  panelFooter: panelFooterClasses,
  toolbar: toolbarClasses,
  columnsButton: columnsButtonClasses,
  columnsPanel: columnsPanelClasses,
  multiCombobox: multiComboboxClassNames,
};

function dataTableSkinClassNames(classNames?: TableClassNames): TableClassNames {
  const { date: _date, checkbox: _checkbox, multiCombobox: _multiCombobox, ...slots } = mergeSlots(dataTableClasses, classNames);
  return {
    ...slots,
    checkbox: mergeSlots(checkboxCompactPartClasses, classNames?.checkbox),
    multiCombobox: mergeSlots(multiComboboxClassNames, classNames?.multiCombobox),
    date: {
      className: cn("w-full", classNames?.date?.className),
      classNames: datePickerSkinProps({ classNames: classNames?.date?.classNames }),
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
