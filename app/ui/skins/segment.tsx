import { SegmentGroup as SegmentGroupHeadless } from "@/ui";
import type { SegmentGroupProps } from "@/ui";
import { buttonLayoutClasses } from "./button";
import { cn } from "../utils/cn";

export type { SegmentGroupProps, SegmentOptionConfig } from "@/ui";

export type SegmentGroupVariant = "borderless" | "bordered";

const segmentLayoutClasses =
  "inline-flex min-h-control min-w-0 select-none items-center justify-center gap-x-2 " +
  "text-nowrap rounded-sm px-3";
const segmentClasses = cn(
  segmentLayoutClasses,
  "cursor-pointer",
  "control-text text-foreground motion-frame",
  "aria-checked:bg-primary aria-checked:text-primary-foreground",
);

const segmentDisabledClasses = cn(
  segmentLayoutClasses,
  "cursor-not-allowed text-disabled-foreground",
);

export const segmentVariants = segmentClasses;

const borderedShellClasses =
  "grid w-fit grid-flow-col auto-cols-fr *:min-w-0 gap-1 rounded-md border-hair border-border p-1 " +
  "control-text text-nowrap text-foreground underline-offset-4";

const borderedCheckedBoxClasses =
  "aria-checked:border-control aria-checked:bg-primary aria-checked:text-primary-foreground aria-checked:shadow-frame";
const borderedCheckedHoverClasses = "aria-checked:hover:bg-primary-hover";

const borderedItemClasses = cn(
  buttonLayoutClasses,
  "h-control cursor-pointer px-2 motion-frame hover:underline focus-visible:focus-ring rounded-sm",
  borderedCheckedBoxClasses,
  borderedCheckedHoverClasses,
);

const borderedItemDisabledClasses = cn(
  buttonLayoutClasses,
  "h-control cursor-not-allowed px-2 text-disabled-foreground motion-frame rounded-sm",
);

const borderlessGroupClasses =
  "grid w-fit min-w-control grid-flow-col auto-cols-fr select-none";

function withDisabledOptions(
  options: SegmentGroupProps["options"],
  disabled: boolean | undefined,
  normalClasses: string,
  disabledClasses: string,
  itemClassName: string | undefined,
) {
  return options.map((option) => ({
    ...option,
    className: cn(
      disabled || option.disabled ? disabledClasses : normalClasses,
      itemClassName,
      option.className,
    ),
  }));
}

export interface SegmentGroupSkinProps extends SegmentGroupProps {
  variant?: SegmentGroupVariant;
}

export function SegmentGroup({ variant = "bordered", className, itemClassName, ...props }: SegmentGroupSkinProps) {
  if (variant === "borderless") {
    return (
      <SegmentGroupHeadless
        {...props}
        className={cn(borderlessGroupClasses, className)}
        options={withDisabledOptions(props.options, props.disabled, segmentVariants, segmentDisabledClasses, itemClassName)}
      />
    );
  }
  return (
    <SegmentGroupHeadless
      {...props}
      className={cn(borderedShellClasses, className)}
      options={withDisabledOptions(props.options, props.disabled, borderedItemClasses, borderedItemDisabledClasses, itemClassName)}
    />
  );
}
