import { Checkbox as CheckboxHeadless, CheckboxGroup as CheckboxGroupHeadless } from "../components/checkbox";
import type { CheckboxProps, CheckboxGroupProps } from "../components/checkbox";
import { cn, mergeSlots } from "../utils/cn";


const inputLayoutClasses =
  "peer absolute left-1/2 top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 opacity-0";

const inputClasses = /* @__PURE__ */ cn(inputLayoutClasses, "cursor-pointer");
const inputDisabledClasses = /* @__PURE__ */ cn(inputLayoutClasses, "cursor-not-allowed");

const indicatorBaseClasses =
  "relative inline-flex size-4 shrink-0 items-center justify-center rounded-(--radius-check) border-hair bg-background shadow-unchecked " +
  "text-foreground motion-frame";
const indicatorClasses = /* @__PURE__ */ cn(
  indicatorBaseClasses,
  "data-selected:border-0 data-selected:bg-primary data-selected:text-primary-foreground data-selected:shadow-checked",
  "has-[:focus-visible]:focus-ring-halo",
);

const iconClasses =
  "size-3 stroke-3 opacity-0 transition-opacity duration-sm ease-frame " +
  "peer-checked:opacity-100 peer-indeterminate:opacity-100";


const labelBaseClasses =
  "group/label flex min-h-control min-w-control cursor-pointer select-none items-center gap-x-4 " +
  "font-field text-foreground";

const labelClasses = labelBaseClasses;
const labelDisabledClasses = /* @__PURE__ */ cn(
  "group/label flex min-h-control min-w-control cursor-not-allowed select-none items-center gap-x-4 " +
    "font-field text-disabled-foreground",
);

const textClasses =
  "group-has-[:checked]/label:not-group-has-[:indeterminate]/label:line-through";

export type CheckboxSize = "regular" | "compact";

/* 原生方框档：直角 14px、无外环光环，选中仍实心填满——整串组档，不叠覆盖类 */
const indicatorCompactClasses =
  "relative inline-flex size-3.5 shrink-0 items-center justify-center rounded-none border-hair bg-background " +
  "text-foreground motion-frame data-selected:border-0 data-selected:bg-primary data-selected:text-primary-foreground " +
  "has-[:focus-visible]:focus-ring";
const labelCompactClasses =
  "group/label flex min-h-7 cursor-pointer select-none items-center gap-x-2 font-field text-foreground";

export const checkboxCompactPartClasses = {
  input: inputClasses,
  indicator: indicatorCompactClasses,
  icon: iconClasses,
  text: textClasses,
  label: labelCompactClasses,
};

const labelCompactDisabledClasses =
  "group/label flex min-h-7 cursor-not-allowed select-none items-center gap-x-2 font-field text-disabled-foreground";

const checkboxCompactDisabledPartClasses = {
  input: inputDisabledClasses,
  indicator: /* @__PURE__ */ cn(indicatorCompactClasses, "border-border bg-disabled text-disabled-foreground"),
  icon: iconClasses,
  text: textClasses,
  label: labelCompactDisabledClasses,
};


export const checkboxPartClasses = {
  input: inputClasses,
  indicator: indicatorClasses,
  icon: iconClasses,
  text: textClasses,
  label: labelClasses,
};

export const checkboxDisabledPartClasses = {
  input: inputDisabledClasses,
  indicator:
    "relative inline-flex size-4 shrink-0 items-center justify-center rounded-(--radius-check) border-hair border-border bg-disabled text-disabled-foreground shadow-unchecked motion-frame",
  icon: iconClasses,
  text: textClasses,
  label: labelDisabledClasses,
};

export function checkboxClasses(disabled: boolean | undefined, overrides?: CheckboxProps["classNames"], size?: CheckboxSize) {
  const base = size === "compact"
    ? (disabled ? checkboxCompactDisabledPartClasses : checkboxCompactPartClasses)
    : (disabled ? checkboxDisabledPartClasses : checkboxPartClasses);
  return mergeSlots(base, overrides);
}


const groupClasses = {
  root: "flex flex-col",
  groupLabel:
    "block w-full ps-2 mb-1 select-none text-sm control-label",
  section:
    "flex flex-col text-sm control-label text-foreground",
  label:
    "px-2 text-sm leading-5 control-label text-foreground",
};

export const checkboxGroupClasses = groupClasses;

export type CheckboxSkinProps = Omit<CheckboxProps, "size"> & { size?: CheckboxSize };

export function Checkbox({ className, classNames, disabled, size, ...props }: CheckboxSkinProps) {
  return (
    <CheckboxHeadless
      {...props}
      disabled={disabled}
      classNames={checkboxClasses(disabled, {
        ...classNames,
        label: /* @__PURE__ */ cn(size === "compact" ? (disabled ? labelCompactDisabledClasses : labelCompactClasses) : (disabled ? labelDisabledClasses : labelClasses), classNames?.label, className),
      }, size)}
    />
  );
}

export function CheckboxGroup({
  className,
  common,
  options,
  classNames,
  disabled,
  size,
  ...props
}: CheckboxGroupProps & { size?: CheckboxSize }) {
  return (
    <CheckboxGroupHeadless
      {...props}
      disabled={disabled}

      classNames={mergeSlots(
        { ...groupClasses, root: /* @__PURE__ */ cn(groupClasses.root, className) },
        classNames,
      )}

      options={options.map((option) =>
        "group" in option
          ? {
              ...option,
              options: option.options.map((child) => ({
                ...child,
                classNames: checkboxClasses(disabled || child.disabled, {
                  ...common?.classNames,
                  ...child.classNames,
                }, size),
              })),
            }
          : {
              ...option,
              classNames: checkboxClasses(disabled || option.disabled, {
                ...common?.classNames,
                ...option.classNames,
              }, size),
            },
      )}
      common={{
        ...common,
        classNames: mergeSlots(size === "compact" ? checkboxCompactPartClasses : checkboxPartClasses, common?.classNames),
      }}
    />
  );
}

export { CheckboxHeadless as CheckboxBase };
