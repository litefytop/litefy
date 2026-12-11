import { DataTableFilterDate as DataTableFilterDateHeadless } from "../components/data-table-filter-date";
import type { DateFilterSlotProps } from "../components/data-table-filter";
import { cn } from "../utils/cn";
import { datePickerSkinProps } from "./date-picker";

/* 日期列子能力皮肤：datePickerSkinProps + w-full（日期列值区不裸奔）；
   由工厂 `createDataTableFilter({ date })` 绑进面板。 */
export function DataTableFilterDateSlot({ className, classNames, ...props }: DateFilterSlotProps) {
  return (
    <DataTableFilterDateHeadless
      {...props}
      className={cn("w-full", className)}
      classNames={datePickerSkinProps({ classNames })}
    />
  );
}
