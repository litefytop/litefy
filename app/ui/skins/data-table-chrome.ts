/* 表格与筛选面板共用的外观串：两枚列头 icon 钮、值清单行。
   单独成文件是为了让 `skins/data-table-filter.tsx` 不必 import `skins/data-table.tsx`——
   后者会连带 table / button / popover 皮肤与整个核心表骨架，把独立的筛选面板条目又撑成 200KB。 */

export const dataTableHeadButtonClasses =
  "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm border-0 bg-transparent p-0 text-inherit " +
  "opacity-60 motion-frame hover:opacity-100 focus-visible:focus-ring [&_svg]:size-3.5 " +
  "data-[filtered]:opacity-100 data-[filtered]:text-foreground data-[sorted]:opacity-100 data-[sorted]:text-foreground " +
  "data-[open]:opacity-100 data-[open]:text-foreground";

export const dataTableValueRowClasses =
  "flex min-h-0 cursor-pointer items-center gap-x-2 rounded-sm px-2 py-1 text-sm text-foreground " +
  "motion-frame hover:bg-accent hover:text-accent-foreground has-[:checked]:font-strong";
