import { ChipGroup as ChipGroupHeadless } from "../components/chip-group";
import type { ChipGroupProps } from "../components/chip-group";
import { cn, mergeSlots } from "../utils/cn";

const rootClasses = "max-w-full overflow-hidden";

const rowClasses = "flex min-w-0 items-center gap-x-1.5";

const measureClasses =
  "flex min-w-0 items-center gap-x-1.5 pointer-events-none absolute -top-[9999px] -left-[9999px]";

const moreClasses = "inline-flex shrink-0";

const chipSlotClasses =
  "chip bg-background text-foreground max-w-40 shrink-0 overflow-hidden text-ellipsis";

export function ChipGroup({ className, classNames, ...props }: ChipGroupProps) {
  return (
    <ChipGroupHeadless
      {...props}
      className={cn(rootClasses, className)}
      classNames={mergeSlots(
        {
          row: rowClasses,
          chip: chipSlotClasses,
          more: moreClasses,
          measure: measureClasses,
        },
        classNames,
      )}
    />
  );
}
