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
  "flex min-h-control cursor-not-allowed select-none items-center gap-x-4 font-field text-disabled-foreground";

const indicatorDisabledClasses =
  "group relative inline-flex size-4 shrink-0 items-center justify-center rounded-pill border-hair border-border bg-disabled shadow-unchecked motion-frame";

export type RadioSize = "regular" | "compact";

/* 原生档：input 不隐藏，直接走浏览器原生 radio 外观，选中色由 accent-primary 上品牌色 */
const inputCompactClasses = /* @__PURE__ */ cn("size-3.5 shrink-0", "accent-primary cursor-pointer");
const inputCompactDisabledClasses = /* @__PURE__ */ cn("size-3.5 shrink-0", "cursor-not-allowed");
const labelCompactClasses =
  "flex min-h-7 cursor-pointer select-none items-center gap-x-2 font-field text-foreground";
const labelCompactDisabledClasses =
  "flex min-h-7 cursor-not-allowed select-none items-center gap-x-2 font-field text-disabled-foreground";

const radioCompactPartClasses = {
  input: inputCompactClasses,
  label: labelCompactClasses,
};

const radioCompactDisabledPartClasses = {
  input: inputCompactDisabledClasses,
  label: labelCompactDisabledClasses,
};


const groupVerticalClasses = "flex flex-col";
const groupHorizontalClasses = "flex flex-row flex-wrap gap-x-4";

const groupLabelClasses =
  "block w-full ps-2 mb-1 select-none text-sm control-label";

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

function radioClasses(disabled: boolean | undefined, overrides?: RadioProps["classNames"], size?: RadioSize) {
  const base = size === "compact"
    ? (disabled ? radioCompactDisabledPartClasses : radioCompactPartClasses)
    : (disabled ? radioDisabledPartClasses : radioPartClasses);
  return mergeSlots(base, overrides);
}

export function Radio({ className, classNames, disabled, size, ...props }: RadioProps & { size?: RadioSize }) {
  return (
    <RadioHeadless
      {...props}
      disabled={disabled}
      classNames={radioClasses(disabled, {
        ...classNames,
        label: /* @__PURE__ */ cn(size === "compact" ? (disabled ? labelCompactDisabledClasses : labelCompactClasses) : (disabled ? labelDisabledClasses : labelClasses), classNames?.label, className),
      }, size)}
    />
  );
}

export interface RadioGroupSkinProps extends RadioGroupProps {
  orientation?: "horizontal" | "vertical";
}

export function RadioGroup({ orientation, size, className, common, options, classNames, disabled, ...props }: RadioGroupSkinProps & { size?: RadioSize }) {
  return (
    <RadioGroupHeadless
      {...props}
      disabled={disabled}

      options={options.map((option) => ({
        ...option,
        classNames: radioClasses(disabled || option.disabled, {
          ...common?.classNames,
          ...option.classNames,
        }, size),
      }))}
      common={{ ...common, classNames: mergeSlots(size === "compact" ? radioCompactPartClasses : radioPartClasses, common?.classNames) }}
      classNames={mergeSlots({ root: /* @__PURE__ */ cn(orientation === "horizontal" ? groupHorizontalClasses : groupVerticalClasses, className), groupLabel: groupLabelClasses }, classNames)}
    />
  );
}
