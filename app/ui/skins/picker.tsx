import { Picker as PickerHeadless } from "../components/picker";
import type { PickerProps } from "../components/picker";
import { cn, mergeSlots } from "../utils/cn";
import { fieldFloatingLabelClasses } from "./field";


const rootClasses = "group relative w-full min-w-0 max-w-[20rem] text-foreground";

const inputBaseClasses =
  "w-full min-h-field px-control-x py-2 leading-5 font-field outline-none";
const inputFaceClasses = "rounded-md border-frame border-border shadow-base";
const inputTrailingClasses = "data-[trailing=true]:pr-9";

const inputClasses = /* @__PURE__ */ cn(
  inputBaseClasses,
  inputFaceClasses,
  inputTrailingClasses,
  "field-invalid cursor-pointer placeholder:text-foreground focus-visible:focus-ring aria-invalid:text-destructive-independent",
);

const inputDisabledClasses = /* @__PURE__ */ cn(
  inputBaseClasses,
  inputFaceClasses,
  inputTrailingClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground placeholder:text-disabled-foreground",
);

const trailingClasses =
  "pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 ";

export const pickerContentLayoutClasses =
  "rounded-md border-frame border-border bg-popover text-popover-foreground shadow-elevated p-[calc(var(--radius-md)/2)] " +
  "[&>div:has(ol)]:max-h-64 [&>div:has(ul)]:max-h-64";

const contentClasses = /* @__PURE__ */ cn(
  "w-fit min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))]",
  pickerContentLayoutClasses,
);

export const pickerRootClasses = rootClasses;

export const pickerPartClasses = {
  input: inputClasses,
  trailing: trailingClasses,
  popover: contentClasses,
};

export const pickerClasses = {
  root: rootClasses,
  input: inputClasses,
  trailing: trailingClasses,
  label: /* @__PURE__ */ cn("block select-none text-sm control-label", fieldFloatingLabelClasses),
  content: contentClasses,
};

export const pickerRootDisabledClasses = rootClasses;
export const pickerInputDisabledClasses = inputDisabledClasses;

export function Picker({ className, classNames, disabled, ...props }: PickerProps) {
  return (
    <PickerHeadless
      {...props}
      disabled={disabled}
      className={/* @__PURE__ */ cn(rootClasses, className)}
      classNames={mergeSlots(
        { input: disabled ? inputDisabledClasses : inputClasses, trailing: trailingClasses, popover: contentClasses },
        classNames,
      )}
    />
  );
}
