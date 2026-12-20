import { DivergingBar as DivergingBarHeadless } from "../components/diverging-bar";
import type { DivergingBarProps } from "../components/diverging-bar";
import { cn, mergeSlots } from "../utils/cn";
import { chartLegendClasses, chartLegendPartClasses } from "./chart-legend";

const rootClasses = "w-full min-w-0";

const svgClasses = "mt-2 w-full";

const gridClasses = "stroke-border";

const axisClasses = "stroke-border";

const labelClasses = "fill-foreground text-xs font-label tracking-label case-label";

const barClasses = "transition-opacity duration-sm data-[dimmed=true]:opacity-35";

const hitClasses = "fill-transparent";

const readoutClasses =
  "mt-2 h-5 truncate text-xs leading-body font-label tracking-label case-label typo-secondary tabular-nums";

const legendClasses = {
  root: chartLegendClasses,
  ...chartLegendPartClasses,
};

export function DivergingBar({ className, classNames, ...props }: DivergingBarProps) {
  const { root: rootOverride, ...slots } = classNames ?? {};
  return (
    <DivergingBarHeadless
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
