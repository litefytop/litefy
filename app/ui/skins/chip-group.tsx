import { ChipGroup as ChipGroupHeadless } from "../components/chip-group";
import type { ChipGroupProps } from "../components/chip-group";
import { cn, mergeSlots } from "../utils/cn";


const rootClasses = "max-w-full overflow-hidden";

const rowClasses = "flex min-w-0 items-center gap-x-1.5";

const measureClasses =
  "flex min-w-0 items-center gap-x-1.5 pointer-events-none absolute -top-[9999px] -left-[9999px]";

const moreClasses = "inline-flex shrink-0";

export const chipBase = /* @__PURE__ */ cn(
  "inline-flex min-h-5 items-center gap-1 rounded-sm border-control border-border px-2",
  "text-xs leading-4 whitespace-nowrap no-underline",
);

export const chipVariants = {
  surface: "bg-background text-foreground",
  primary: "bg-primary text-primary-foreground",
  outline: "bg-transparent text-foreground",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
  destructive: "bg-destructive text-destructive-foreground",
  info: "bg-info text-info-foreground",
};

export type ChipVariant = keyof typeof chipVariants;

export const chipClasses = /* @__PURE__ */ cn(chipBase, chipVariants.surface);

function pickVariant(value: unknown): ChipVariant {
  return typeof value === "string" && value in chipVariants
    ? (value as ChipVariant)
    : "surface";
}

export function ChipGroup({ className, classNames, ...props }: ChipGroupProps) {
  const chipClass = /* @__PURE__ */ cn(
    chipBase,
    chipVariants[pickVariant((props as Record<string, unknown>)["data-variant"])],
    "max-w-40 shrink-0 overflow-hidden text-ellipsis",
  );
  return (
    <ChipGroupHeadless
      {...props}
      className={/* @__PURE__ */ cn(rootClasses, className)}
      classNames={mergeSlots(
        {
          row: rowClasses,
          chip: chipClass,
          more: moreClasses,
          measure: measureClasses,
        },
        classNames,
      )}
    />
  );
}