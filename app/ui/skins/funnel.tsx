import { Funnel as FunnelHeadless } from "../components/funnel";
import type { FunnelProps } from "../components/funnel";
import { cn, mergeSlots } from "../utils/cn";
import { chartLegendClasses, chartLegendPartClasses } from "./chart-legend";

const rootClasses = "w-full min-w-0";

const svgClasses = "mt-2 w-full";

const bandClasses = "transition-opacity duration-sm data-[dimmed=true]:opacity-35";

const labelClasses = "fill-foreground text-xs font-label tracking-label case-label";

const valueClasses = "typo-secondary fill-current text-xs tabular-nums";

const legendClasses = {
  root: chartLegendClasses,
  ...chartLegendPartClasses,
};

export function Funnel({ className, classNames, ...props }: FunnelProps) {
  const { root: rootOverride, ...slots } = classNames ?? {};
  return (
    <FunnelHeadless
      {...props}
      className={/* @__PURE__ */ cn(rootClasses, rootOverride, className)}
      classNames={{
        ...mergeSlots(
          {
            svg: svgClasses,
            band: bandClasses,
            label: labelClasses,
            value: valueClasses,
          },
          slots,
        ),
        legend: mergeSlots(legendClasses, classNames?.legend),
      }}
    />
  );
}
