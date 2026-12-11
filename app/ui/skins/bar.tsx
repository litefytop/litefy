import { Bar as BarHeadless } from "../components/bar";
import type { BarProps } from "../components/bar";
import { cn, mergeSlots } from "../utils/cn";
import { chartLegendClasses, chartLegendPartClasses } from "./chart-legend";

const rootClasses = "w-full min-w-0";

const svgClasses = "mt-2 w-full";

const gridClasses = "stroke-border";

const axisClasses = "stroke-border";

const labelClasses = "fill-foreground text-xs control-label";

const barClasses = "transition-opacity duration-sm data-[dimmed=true]:opacity-35";

const readoutClasses =
  "mt-2 h-5 truncate text-xs leading-body control-label text-muted-foreground tabular-nums";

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
          },
          slots,
        ),
        legend: mergeSlots(legendClasses, classNames?.legend),
      }}
    />
  );
}
