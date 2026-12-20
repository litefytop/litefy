import { Waterfall as WaterfallHeadless } from "../components/waterfall";
import type { WaterfallProps } from "../components/waterfall";
import { cn, mergeSlots } from "../utils/cn";

const rootClasses = "w-full min-w-0";

const svgClasses = "mt-2 w-full";

const gridClasses = "stroke-border";

const axisClasses = "stroke-border";

const labelClasses = "fill-foreground text-xs font-label tracking-label case-label";

const barClasses =
  "data-[tone=up]:fill-success-fill data-[tone=down]:fill-destructive-fill " +
  "transition-opacity duration-sm data-[dimmed=true]:opacity-35";

const valueClasses =
  "fill-foreground text-xs font-label tracking-label case-label tabular-nums transition-opacity duration-sm data-[dimmed=true]:opacity-35";

const connectorClasses = "stroke-border [stroke-dasharray:4_4]";

const hitClasses = "fill-transparent";

const readoutClasses =
  "mt-2 h-5 truncate text-xs leading-body font-label tracking-label case-label typo-secondary tabular-nums";

export function Waterfall({ className, classNames, ...props }: WaterfallProps) {
  const { root: rootOverride, ...slots } = classNames ?? {};
  return (
    <WaterfallHeadless
      {...props}
      className={/* @__PURE__ */ cn(rootClasses, rootOverride, className)}
      classNames={mergeSlots(
        {
          svg: svgClasses,
          grid: gridClasses,
          axis: axisClasses,
          label: labelClasses,
          bar: barClasses,
          value: valueClasses,
          connector: connectorClasses,
          hit: hitClasses,
          readout: readoutClasses,
        },
        slots,
      )}
    />
  );
}
