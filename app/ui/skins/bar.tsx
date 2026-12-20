import { Bar as BarHeadless } from "../components/bar";
import type { BarProps } from "../components/bar";
import { cn, mergeSlots } from "../utils/cn";
import { chartLegendClasses, chartLegendPartClasses } from "./chart-legend";

const rootClasses = "w-full min-w-0";

const svgClasses = "mt-2 w-full";

const gridClasses = "stroke-border";

const axisClasses = "stroke-border";

const labelClasses = "fill-foreground text-xs font-label tracking-label case-label";

const barClasses = "transition-opacity duration-sm data-[dimmed=true]:opacity-35";

const readoutClasses =
  "mt-2 flex h-5 items-center gap-x-3 overflow-hidden text-xs leading-body font-label tracking-label case-label typo-secondary tabular-nums";

const readoutCategoryClasses = "shrink-0 typo-secondary";

const readoutItemClasses = "flex shrink-0 items-center gap-x-1.5";

const readoutSwatchClasses = "size-2.5 shrink-0 rounded-sm";

const readoutValueClasses = "tabular-nums";

const legendClasses = {
  root: chartLegendClasses,
  ...chartLegendPartClasses,
};

export function Bar({ className, classNames, ...props }: BarProps) {
  const { root: rootOverride, ...slots } = classNames ?? {};
  return (
    <BarHeadless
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
            readout: readoutClasses,
            readoutCategory: readoutCategoryClasses,
            readoutItem: readoutItemClasses,
            readoutSwatch: readoutSwatchClasses,
            readoutValue: readoutValueClasses,
          },
          slots,
        ),
        legend: mergeSlots(legendClasses, classNames?.legend),
      }}
    />
  );
}
