import { SegmentGroup as SegmentGroupHeadless } from "../components/segment";
import type { SegmentGroupProps } from "../components/segment";
import { buttonLayoutClasses } from "./button";
import { cn } from "../utils/cn";

export type { SegmentGroupProps, SegmentOptionConfig } from "../components/segment";

export type SegmentGroupVariant = "borderless" | "bordered";

const segmentLayoutClasses =
  "inline-flex h-control min-w-0 select-none items-center justify-center gap-x-2 " +
  "text-nowrap rounded-sm px-control-x pure-icon";
const segmentClasses = /* @__PURE__ */ cn(
  segmentLayoutClasses,
  "cursor-pointer",
  "text-label leading-label font-label tracking-label case-label text-foreground motion-frame",
  "aria-checked:bg-primary aria-checked:text-primary-fg",
);

const segmentDisabledClasses = /* @__PURE__ */ cn(
  segmentLayoutClasses,
  "cursor-not-allowed text-disabled-fg",
);

export const segmentVariants = segmentClasses;

const borderedShellClasses =
  "grid w-fit grid-flow-col auto-cols-fr *:min-w-0 gap-1 rounded-md border-hair border-border p-1 " +
  "text-label leading-label font-label tracking-label case-label text-nowrap text-foreground underline-offset-4";

const borderedCheckedBoxClasses =
  "aria-checked:border-control aria-checked:bg-primary aria-checked:text-primary-fg aria-checked:shadow-frame";

const borderedItemClasses = /* @__PURE__ */ cn(
  buttonLayoutClasses,
  "h-control cursor-pointer px-control-x motion-frame not-aria-checked:hover:underline focus-visible:focus-ring rounded-sm pure-icon",
  borderedCheckedBoxClasses,
);

const borderedItemDisabledClasses = /* @__PURE__ */ cn(
  buttonLayoutClasses,
  "h-control cursor-not-allowed px-control-x text-disabled-fg motion-frame rounded-sm pure-icon",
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
    className: /* @__PURE__ */ cn(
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
        className={/* @__PURE__ */ cn(borderlessGroupClasses, className)}
        options={withDisabledOptions(props.options, props.disabled, segmentVariants, segmentDisabledClasses, itemClassName)}
      />
    );
  }
  return (
    <SegmentGroupHeadless
      {...props}
      className={/* @__PURE__ */ cn(borderedShellClasses, className)}
      options={withDisabledOptions(props.options, props.disabled, borderedItemClasses, borderedItemDisabledClasses, itemClassName)}
    />
  );
}
