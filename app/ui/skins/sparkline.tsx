import { Sparkline as SparklineHeadless } from "../components/sparkline";
import type { SparklineProps } from "../components/sparkline";
import { cn, mergeSlots } from "../utils/cn";

const rootClasses = "h-12 w-32";

const lineClasses =
  "fill-none stroke-2 line-cap line-join data-[tone=up]:stroke-success-independent data-[tone=down]:stroke-destructive-independent";

const areaClasses = "data-[tone=up]:fill-success-fill data-[tone=down]:fill-destructive-fill";

const barClasses = "data-[tone=up]:fill-success-fill data-[tone=down]:fill-destructive-fill";

export function Sparkline({ className, classNames, ...props }: SparklineProps) {
  return (
    <SparklineHeadless
      {...props}
      className={/* @__PURE__ */ cn(rootClasses, className)}
      classNames={mergeSlots({ line: lineClasses, area: areaClasses, bar: barClasses }, classNames)}
    />
  );
}
