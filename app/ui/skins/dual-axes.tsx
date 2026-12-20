import { DualAxes as DualAxesHeadless } from "../components/dual-axes";
import type { DualAxesProps } from "../components/dual-axes";
import { cn, mergeSlots } from "../utils/cn";
import { chartLegendClasses, chartLegendPartClasses } from "./chart-legend";

const rootClasses = "w-full min-w-0";

const svgClasses = "mt-2 w-full";

const gridClasses = "stroke-border";

const axisClasses = "stroke-border";

const labelClasses = "fill-foreground text-xs font-label tracking-label case-label";

const barClasses = "transition-opacity duration-sm data-[dimmed=true]:opacity-35";

const lineClasses =
  "fill-none stroke-[1.5] [stroke-linejoin:round] [stroke-linecap:round] transition-opacity duration-sm data-[dimmed=true]:opacity-35";

const areaClasses = "stroke-none transition-opacity duration-sm data-[dimmed=true]:opacity-35";

const hitClasses = "fill-transparent";

const readoutClasses =
  "mt-2 h-5 truncate text-xs leading-body font-label tracking-label case-label typo-secondary tabular-nums";

const legendClasses = {
  root: chartLegendClasses,
  ...chartLegendPartClasses,
};

export function DualAxes({ className, classNames, ...props }: DualAxesProps) {
  const { root: rootOverride, ...slots } = classNames ?? {};
  return (
    <DualAxesHeadless
      {...props}
      className={/* @__PURE__ */ cn(rootClasses, rootOverride, className)}
      classNames={{
        ...mergeSlots(
          {
            svg: svgClasses,
            grid: gridClasses,
            axis: axisClasses,
            label: labelClasses,
            bar: barClasses,
            line: lineClasses,
            area: areaClasses,
            hit: hitClasses,
            readout: readoutClasses,
          },
          slots,
        ),
        legend: mergeSlots(legendClasses, classNames?.legend),
      }}
    />
  );
}
