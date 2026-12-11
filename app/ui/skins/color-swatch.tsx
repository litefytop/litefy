import { SegmentGroup as SegmentGroupHeadless } from "../components/segment";
import type { SegmentGroupProps } from "../components/segment";
import type { CSSProperties } from "react";
import { cn } from "../utils/cn";


const itemLayoutClasses = "m-1 size-6 rounded-md border-hair border-border shadow-frame motion-frame";

const itemClasses = /* @__PURE__ */ cn(
  itemLayoutClasses,
  "cursor-pointer bg-(--swatch-color) aria-checked:shadow-checked focus-visible:focus-ring-halo",
);

const itemDisabledClasses = /* @__PURE__ */ cn(
  itemLayoutClasses,
  "cursor-not-allowed bg-disabled",
);


export const colorSwatchItemClasses = itemClasses;

export interface ColorSwatchOptionConfig {
  value: string;
  label: string;
  color: string;
  disabled?: boolean;
  attrs?: Record<string, string>;
}

export type ColorSwatchProps = Omit<SegmentGroupProps, "options" | "itemClassName" | "children"> & {
  options: ColorSwatchOptionConfig[];
};

const groupLayoutClasses = "flex w-fit flex-wrap items-center";

export function ColorSwatch({ options, disabled, className, ...props }: ColorSwatchProps) {
  return (
    <SegmentGroupHeadless
      {...props}
      className={/* @__PURE__ */ cn(groupLayoutClasses, className)}
      disabled={disabled}
      itemClassName={/* @__PURE__ */ cn(itemClasses, "text-transparent")}
      options={options.map((option) => {
        const optionDisabled = disabled || option.disabled;
        return {
          value: option.value,
          label: option.label,
          disabled: optionDisabled,
          className: /* @__PURE__ */ cn(optionDisabled ? itemDisabledClasses : itemClasses, "text-transparent"),
          attrs: { title: option.label, ...option.attrs },
          style: {
            "--swatch-color": optionDisabled ? "var(--color-disabled)" : option.color,
            "--shadow-checked": optionDisabled
              ? "none"
              : `0 0 0 2px var(--background), 0 0 0 4px ${option.color}`,
          } as CSSProperties,
        };
      })}
    />
  );
}
