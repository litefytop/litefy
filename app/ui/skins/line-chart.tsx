import { Chart as ChartHeadless } from "../components/chart";
import type { ChartProps } from "../components/chart";
import { cn, mergeSlots } from "../utils/cn";
import { chartLegendClasses, chartLegendPartClasses } from "./chart-legend";


const rootClasses = "group/chart w-full min-w-0";

const toolbarClasses = "flex items-center justify-end gap-1 mb-1";

const toolbarButtonClasses =
  "flex h-7 w-7 items-center justify-center rounded-md border border-border text-foreground " +
  "cursor-pointer not-aria-pressed:hover:bg-accent not-aria-pressed:hover:text-accent-foreground " +
  "aria-pressed:bg-primary aria-pressed:text-primary-foreground";

const bodyClasses = "relative mt-2 mb-2";

const canvasWrapClasses = "w-full";

const canvasClasses =
  "w-full cursor-crosshair touch-none select-none data-[mode=pan]:cursor-grab";

const tooltipClasses =
  "pointer-events-none absolute top-0 left-0 hidden rounded-xl border-frame border-border bg-popover " +
  "px-2 py-1.5 text-xs leading-4 text-foreground shadow-elevated";

const tooltipHeaderClasses = "mb-1 text-xs font-semibold tracking-label case-label";

const tooltipRowClasses = "flex items-center gap-x-1.5 min-w-30 font-field";

const tooltipSwatchClasses = "w-2.5 h-0.5 rounded-sm border-control border-border flex-none";

const tooltipValueClasses = "ml-auto font-strong tabular-nums";

const framedClasses =
  "rounded-lg bg-popover text-popover-foreground border-frame border-border shadow-block p-3";

export interface ChartSkinProps extends ChartProps {
  framed?: boolean;
}

export function Chart({
  className,
  classNames,
  disableToolbar = false,
  framed = false,
  ...props
}: ChartSkinProps) {
  return (
    <ChartHeadless
      {...props}
      disableToolbar={disableToolbar}
      className={/* @__PURE__ */ cn(rootClasses, framed && framedClasses, className)}
      classNames={{
        ...mergeSlots(
          {
            toolbar: toolbarClasses,
            toolbarButton: toolbarButtonClasses,
            body: bodyClasses,
            canvasWrap: canvasWrapClasses,
            canvas: canvasClasses,
            tooltip: tooltipClasses,
            tooltipHeader: tooltipHeaderClasses,
            tooltipRow: tooltipRowClasses,
            tooltipSwatch: tooltipSwatchClasses,
            tooltipValue: tooltipValueClasses,
          },
          classNames,
        ),
        legend: mergeSlots(
          { root: chartLegendClasses, ...chartLegendPartClasses },
          classNames?.legend,
        ),
      }}
    />
  );
}
