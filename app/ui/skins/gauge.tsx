import { Gauge as GaugeHeadless } from "../components/gauge";
import type { GaugeProps } from "../components/gauge";
import { cn, mergeSlots } from "../utils/cn";

const rootClasses = "w-full min-w-0";

const svgClasses = "mt-2 w-full max-w-64 mx-auto";

const trackClasses = "stroke-border";

const readoutClasses = "fill-foreground text-h3 leading-head font-strong tabular-nums";

const labelClasses = "typo-secondary fill-current text-xs font-label tracking-label case-label";

export function Gauge({ className, classNames, ...props }: GaugeProps) {
  const { root: rootOverride, ...slots } = classNames ?? {};
  return (
    <GaugeHeadless
      {...props}
      className={/* @__PURE__ */ cn(rootClasses, rootOverride, className)}
      classNames={{
        ...mergeSlots(
          {
            svg: svgClasses,
            track: trackClasses,
            readout: readoutClasses,
            label: labelClasses,
          },
          slots,
        ),
      }}
    />
  );
}
