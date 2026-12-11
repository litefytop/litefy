import { DataTableFilterText as DataTableFilterTextHeadless } from "../components/data-table-filter-text";
import type { TextFilterSlotProps } from "../components/data-table-filter";
import { mergeSlots } from "../utils/cn";
import { multiComboboxClassNames } from "./multi-combobox";

/* 文字列子能力皮肤：multiComboboxClassNames 整注入（输入常驻 → 候选 → 已选三段版式）；
   由工厂 `createDataTableFilter({ text })` 绑进面板。 */
export function DataTableFilterTextSlot({ classNames, ...props }: TextFilterSlotProps) {
  return (
    <DataTableFilterTextHeadless
      {...props}
      classNames={mergeSlots(multiComboboxClassNames, classNames)}
    />
  );
}
