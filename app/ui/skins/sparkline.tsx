import { Sparkline as SparklineHeadless } from "../components/sparkline";
import type { SparklineProps } from "../components/sparkline";
import { cn, mergeSlots } from "../utils/cn";


const rootClasses = "h-12 w-32";

const barClasses = "fill-current";
const areaClasses = "fill-current [fill-opacity:0.15]";
const lineClasses = "fill-none stroke-current stroke-2 line-cap line-join";

export function Sparkline({ className, classNames, ...props }: SparklineProps) {
  return (
    <SparklineHeadless
      {...props}
      className={/* @__PURE__ */ cn(rootClasses, className)}
      classNames={mergeSlots({ bar: barClasses, area: areaClasses, line: lineClasses }, classNames)}
    />
  );
}
