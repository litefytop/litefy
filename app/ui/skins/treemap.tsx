import { Treemap as TreemapHeadless } from "../components/treemap";
import type { TreemapProps } from "../components/treemap";
import { cn, mergeSlots } from "../utils/cn";

const rootClasses = "w-full min-w-0";

const svgClasses = "mt-2 w-full";

const tileClasses = "transition-opacity duration-sm data-[dimmed=true]:opacity-35";

const labelClasses = "fill-primary-fg text-xs font-label tracking-label case-label tabular-nums";

const readoutClasses =
  "mt-2 h-5 truncate text-xs leading-body font-label tracking-label case-label typo-secondary tabular-nums";

export function Treemap({ className, classNames, ...props }: TreemapProps) {
  const { root: rootOverride, ...slots } = classNames ?? {};
  return (
    <TreemapHeadless
      {...props}
      className={/* @__PURE__ */ cn(rootClasses, rootOverride, className)}
      classNames={mergeSlots(
        {
          svg: svgClasses,
          tile: tileClasses,
          label: labelClasses,
          readout: readoutClasses,
        },
        slots,
      )}
    />
  );
}
