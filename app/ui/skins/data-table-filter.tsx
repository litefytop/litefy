import { DataTableFilter as DataTableFilterHeadless } from "../components/data-table-filter";
import type { DataTableFilterClassNames, DataTableFilterProps } from "../components/data-table-filter";
import type { MultiComboboxClassNames } from "../components/multi-combobox";
import { cn, mergeSlots } from "../utils/cn";
import { buttonVariants } from "./button";
import { checkboxPartClasses } from "./checkbox";
import { popoverClasses } from "./popover";
import { datePickerSkinProps } from "./date-picker";
import { multiComboboxClassNames } from "./multi-combobox";

const dataTableHeadButtonClasses = /* @__PURE__ */ cn(
  "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent p-0 text-inherit",
  "opacity-60 motion-frame hover:opacity-100 focus-visible:focus-ring [&_svg]:size-3.5",
  "data-[filtered]:opacity-100 data-[filtered]:text-foreground data-[sorted]:opacity-100 data-[sorted]:text-foreground",
  "data-[open]:opacity-100 data-[open]:text-foreground",
);
const dataTableValueRowClasses =
  "flex min-h-control cursor-pointer items-center gap-x-2 rounded-sm px-2 py-1 text-sm text-foreground " +
  "motion-frame hover:bg-accent hover:text-accent-fg has-[:checked]:font-strong";


const filterPanelClasses = /* @__PURE__ */ cn(popoverClasses.content, "w-72 space-y-2 rounded-none p-2");

const panelInputClasses =
  "h-control w-full min-w-0 rounded-none border-hair border-border bg-background px-3 text-sm text-foreground shadow-frame " +
  "motion-frame placeholder:text-inherit focus-visible:focus-ring";

const valueSearchClasses = "border-b-hair border-border pb-2";

const valueListClasses = "flex max-h-56 flex-col overflow-y-auto pb-2";

const numberListClasses = "flex flex-col gap-y-2 border-b-hair border-border pb-2";

const numberRowClasses = "flex items-center gap-x-1.5 [&>*:not(button)]:min-w-0 [&>*:not(button)]:flex-1";

const addConditionClasses =
  "inline-flex h-control cursor-pointer items-center justify-center gap-x-2 rounded-md border-0 bg-transparent " +
  "px-2 text-sm typo-secondary motion-frame focus-visible:focus-ring [&_svg]:size-4";

const removeConditionClasses = /* @__PURE__ */ cn(buttonVariants.text, "pure-icon");

const conditionRowClasses = "border-b-hair border-border pb-2";

const panelFooterClasses =
  "flex items-center justify-between gap-2 border-t-hair border-border pt-2 " +
  "[&>button]:inline-flex [&>button]:h-control [&>button]:cursor-pointer [&>button]:items-center [&>button]:justify-center " +
  "[&>button]:gap-x-2 [&>button]:rounded-md [&>button]:border-hair [&>button]:border-border [&>button]:bg-background " +
  "[&>button]:px-control-x [&>button]:text-sm [&>button]:text-foreground [&>button]:shadow-frame " +
  "[&>button]:hover:bg-accent [&>button]:hover:text-accent-fg [&>button]:focus-visible:focus-ring " +
  "[&>button[data-variant=text]]:border-0 [&>button[data-variant=text]]:bg-transparent [&>button[data-variant=text]]:px-2 " +
  "[&>button[data-variant=text]]:typo-secondary [&>button[data-variant=text]]:shadow-none";

const filterClasses: DataTableFilterClassNames = {
  trigger: dataTableHeadButtonClasses,
  panel: filterPanelClasses,
  panelInput: panelInputClasses,
  valueSearch: valueSearchClasses,
  valueList: valueListClasses,
  valueRow: dataTableValueRowClasses,
  numberList: numberListClasses,
  numberRow: numberRowClasses,
  addCondition: addConditionClasses,
  removeCondition: removeConditionClasses,
  conditionRow: conditionRowClasses,
  panelFooter: panelFooterClasses,
};

export function DataTableFilter<T extends object>({ classNames, ...props }: DataTableFilterProps<T>) {
  const merged = mergeSlots(filterClasses as Record<string, unknown>, classNames) as DataTableFilterClassNames;
  return (
    <DataTableFilterHeadless
      {...props}
      classNames={{
        ...merged,
        checkbox: mergeSlots(checkboxPartClasses, classNames?.checkbox as Record<string, string> | undefined),
        date: datePickerSkinProps({ classNames: classNames?.date, className: "w-full" }),
        text: mergeSlots(
            mergeSlots(multiComboboxClassNames, {
                list: "h-40",
                footer: "hidden",
            }),
            classNames?.text,
        ) as MultiComboboxClassNames,
      }}
    />
  );
}
