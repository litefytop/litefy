import { CountUp as CountUpHeadless } from "../components/count-up";
import type { CountUpProps } from "../components/count-up";
import { cn, mergeSlots } from "../utils/cn";

const rootClasses = "relative tabular-nums";

const finalClasses = "pointer-events-none absolute size-px opacity-0";

const skinClassNames = {
  final: finalClasses,
};

export function CountUp({ className, classNames, ...props }: CountUpProps) {
  return (
    <CountUpHeadless
      {...props}
      className={/* @__PURE__ */ cn(rootClasses, className)}
      classNames={mergeSlots(skinClassNames, classNames)}
    />
  );
}
