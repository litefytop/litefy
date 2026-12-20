import { Heatmap as HeatmapHeadless } from "../components/heatmap";
import type { HeatmapProps } from "../components/heatmap";
import { cn, mergeSlots } from "../utils/cn";

const rootClasses = "w-full min-w-0";

const svgClasses = "mt-2 w-full";

const cellClasses = "data-[hovered=true]:stroke-foreground data-[hovered=true]:stroke-1";

const rowLabelClasses = "fill-foreground text-xs font-label tracking-label case-label";

const columnLabelClasses = "fill-foreground text-xs font-label tracking-label case-label";

const readoutClasses =
  "mt-2 h-5 truncate text-xs leading-body font-label tracking-label case-label typo-secondary tabular-nums";

export function Heatmap({ className, classNames, ...props }: HeatmapProps) {
  const { root: rootOverride, ...slots } = classNames ?? {};
  return (
    <HeatmapHeadless
      {...props}
      className={/* @__PURE__ */ cn(rootClasses, rootOverride, className)}
      classNames={{
        ...mergeSlots(
          {
            svg: svgClasses,
            cell: cellClasses,
            rowLabel: rowLabelClasses,
            columnLabel: columnLabelClasses,
            readout: readoutClasses,
          },
          slots,
        ),
      }}
    />
  );
}
