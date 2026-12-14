import * as React from "react";
import { DataTableFilter as DataTableFilterHeadless } from "../components/data-table-filter";
import type { DataTableFilterClassNames, DataTableFilterProps, DateFilterSlotProps, TextFilterSlotProps } from "../components/data-table-filter";
import { cn, mergeSlots } from "../utils/cn";
import { checkboxCompactPartClasses } from "./checkbox";
import { compactHeightClasses } from "./field";
import { popoverClasses } from "./popover";

/* 列头 icon 钮与值清单行本皮肤自答（与 data-table 皮肤各持一份，仍不 import 整包，用户定 2026-12-14） */
const dataTableHeadButtonClasses = /* @__PURE__ */ cn(
  "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent p-0 text-inherit",
  "opacity-60 motion-frame hover:opacity-100 focus-visible:focus-ring [&_svg]:size-3.5",
  "data-[filtered]:opacity-100 data-[filtered]:text-foreground data-[sorted]:opacity-100 data-[sorted]:text-foreground",
  "data-[open]:opacity-100 data-[open]:text-foreground",
);
const dataTableValueRowClasses =
  "flex min-h-0 cursor-pointer items-center gap-x-2 rounded-sm px-2 py-1 text-sm text-foreground " +
  "motion-frame hover:bg-accent hover:text-accent-foreground has-[:checked]:font-strong";

/* 列头筛选面板皮肤（用户定 2026-12-11 从 data-table 拆出）：面板紧凑档——无圆角 + 28px 双令牌
   （与紧凑按钮齐高），令牌不外溢；触发钮沿用列头 icon 钮那串，两枚钮外观必须一致。
   二次拆分（同日）：核心皮肤不带子能力，工厂 `createDataTableFilter` 绑槽，全量成品见 -full。 */

/* 面板紧凑档：无圆角 + 28px（compactHeightClasses 就地重答高度令牌，与紧凑按钮齐高），令牌不外溢 */
const filterPanelClasses = /* @__PURE__ */ `${popoverClasses.content} w-72 space-y-2 rounded-none p-2 ${compactHeightClasses}`;

const panelInputClasses =
  "h-7 w-full min-w-0 rounded-none border-hair border-border bg-background px-2 text-sm text-foreground shadow-frame " +
  "motion-frame placeholder:text-inherit focus-visible:focus-ring";

const valueSearchClasses = "border-b-hair border-border pb-2";

const valueListClasses = "flex max-h-52 flex-col overflow-y-auto pb-2";

/* 数字条件行：选择器 + 输入各占一半，行尾移除钮；添加条件为文字钮（用户定 2026-12-10） */
const numberListClasses = "flex flex-col gap-y-2 border-b-hair border-border pb-2";

const numberRowClasses = "flex items-center gap-x-1.5 [&>*:not(button)]:min-w-0 [&>*:not(button)]:flex-1";

const addConditionClasses =
  "inline-flex h-7 cursor-pointer items-center justify-center gap-x-1 rounded-sm border-0 bg-transparent " +
  "px-1 text-sm typo-secondary motion-frame focus-visible:focus-ring [&_svg]:size-3.5";

const conditionRowClasses = "border-b-hair border-border pb-2";

const panelFooterClasses =
  "flex items-center justify-between gap-2 border-t-hair border-border pt-2 " +
  "[&>button]:inline-flex [&>button]:h-7 [&>button]:cursor-pointer [&>button]:items-center [&>button]:justify-center " +
  "[&>button]:rounded-sm [&>button]:border-hair [&>button]:border-border [&>button]:bg-background [&>button]:px-2 " +
  "[&>button]:text-sm [&>button]:text-foreground [&>button]:shadow-frame [&>button]:hover:bg-accent [&>button]:hover:text-accent-foreground " +
  "[&>button]:focus-visible:focus-ring " +
  "[&>button[data-variant=text]]:border-0 [&>button[data-variant=text]]:bg-transparent [&>button[data-variant=text]]:typo-secondary " +
  "[&>button[data-variant=text]]:shadow-none";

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
  conditionRow: conditionRowClasses,
  panelFooter: panelFooterClasses,
};

/* 工厂：把子能力槽绑成成品面板——宿主须提升为模块级常量，勿在渲染中内联调用 */
export function createDataTableFilter({ date, text }: { date?: React.ComponentType<DateFilterSlotProps>; text?: React.ComponentType<TextFilterSlotProps> } = {}) {
  return function DataTableFilterBound<T extends object>({ classNames, ...props }: DataTableFilterProps<T>) {
    const merged = mergeSlots(filterClasses as Record<string, unknown>, classNames) as DataTableFilterClassNames;
    return (
      <DataTableFilterHeadless
        {...props}
        date={date}
        text={text}
        classNames={{
          ...merged,
          checkbox: mergeSlots(checkboxCompactPartClasses, classNames?.checkbox as Record<string, string> | undefined),
        }}
      />
    );
  };
}

/* 核心成品：不带子能力——date / text 列走回退值区，只用枚举与数字筛选的页面用它 */
export const DataTableFilter = /* @__PURE__ */ createDataTableFilter();
