import { Radio as RadioHeadless, RadioGroup as RadioGroupHeadless } from "../components/radio";
import type { RadioProps, RadioGroupProps } from "../components/radio";
import { cn, mergeSlots } from "../utils/cn";


const inputLayoutClasses =
  "absolute left-1/2 top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 opacity-0";

const inputClasses = /* @__PURE__ */ cn(inputLayoutClasses, "cursor-pointer");
const inputDisabledClasses = /* @__PURE__ */ cn(inputLayoutClasses, "cursor-not-allowed");

const indicatorBaseClasses =
  "group relative inline-flex size-4 shrink-0 items-center justify-center rounded-pill bg-background shadow-unchecked " +
  "border-hair motion-frame";
const indicatorStateClasses =
  "has-[:checked]:border-0 has-[:checked]:bg-primary has-[:checked]:shadow-checked " +
  "has-[:focus-visible]:focus-ring-halo";

const indicatorClasses = /* @__PURE__ */ cn(indicatorBaseClasses, indicatorStateClasses);


const labelClasses =
  "flex min-h-control cursor-pointer select-none items-center gap-x-4 font-field text-foreground";

const labelDisabledClasses =
  "flex min-h-control cursor-not-allowed select-none items-center gap-x-4 font-field text-disabled-fg";

const indicatorDisabledClasses =
  "group relative inline-flex size-4 shrink-0 items-center justify-center rounded-pill border-hair border-border bg-disabled shadow-unchecked motion-frame";

const groupVerticalClasses = "flex flex-col";
const groupHorizontalClasses = "flex flex-row flex-wrap gap-x-4";

const groupLabelClasses =
  "block w-full ps-2 mb-1 select-none text-sm font-label tracking-label case-label";

export const radioPartClasses = {
  input: inputClasses,
  indicator: indicatorClasses,
  label: labelClasses,
};

export const radioDisabledPartClasses = {
  input: inputDisabledClasses,
  indicator: indicatorDisabledClasses,
  label: labelDisabledClasses,
};

function radioClasses(disabled: boolean | undefined, overrides?: RadioProps["classNames"]) {
  return mergeSlots(disabled ? radioDisabledPartClasses : radioPartClasses, overrides);
}

export function Radio({ className, classNames, disabled, ...props }: RadioProps) {
  return (
    <RadioHeadless
      {...props}
      disabled={disabled}
      classNames={radioClasses(disabled, {
        ...classNames,
        label: /* @__PURE__ */ cn(disabled ? labelDisabledClasses : labelClasses, classNames?.label, className),
      })}
    />
  );
}

export interface RadioGroupSkinProps extends RadioGroupProps {
  orientation?: "horizontal" | "vertical";
}

export function RadioGroup({ orientation, className, common, options, classNames, disabled, ...props }: RadioGroupSkinProps) {
  return (
    <RadioGroupHeadless
      {...props}
      disabled={disabled}

      options={options.map((option) => ({
        ...option,
        classNames: radioClasses(disabled || option.disabled, {
          ...common?.classNames,
          ...option.classNames,
        }),
      }))}
      common={{ ...common, classNames: mergeSlots(radioPartClasses, common?.classNames) }}
      classNames={mergeSlots({ root: /* @__PURE__ */ cn(orientation === "horizontal" ? groupHorizontalClasses : groupVerticalClasses, className), groupLabel: groupLabelClasses }, classNames)}
    />
  );
}
