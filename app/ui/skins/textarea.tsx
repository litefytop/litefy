import { Textarea as TextareaHeadless } from "../components/textarea";
import type { TextareaProps } from "../components/textarea";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses, fieldFloatingLabelClasses } from "./field";
import { fieldClassesByState } from "./field";

const fieldTextareaLayoutClasses =
  "min-w-0 grow basis-0 self-stretch resize-y border-0 px-3 py-3 font-field " +
  "placeholder:font-field focus:outline-hidden";

export const fieldTextareaClasses = /* @__PURE__ */ cn(
  fieldTextareaLayoutClasses,
  "placeholder:text-inherit",
);

export const fieldTextareaDisabledClasses = /* @__PURE__ */ cn(
  fieldTextareaLayoutClasses,
  "pointer-events-none placeholder:text-inherit",
);

export function Textarea({ className, disabled, label, fieldClassNames, ...props }: TextareaProps) {
  const floating = label !== undefined;
  const valueClasses = disabled ? fieldTextareaDisabledClasses : fieldTextareaClasses;
  return (
    <TextareaHeadless
      {...props}
      disabled={disabled}
      label={label}
      className={className}
      classNames={{
        field: /* @__PURE__ */ cn(
          fieldClassesByState(disabled),
          "items-start min-h-20 resize-y",
          className,
        ),
        root: valueClasses,
      }}
      fieldClassNames={mergeSlots(
        floating
          ? {
              ...fieldChromeClasses,
              label: /* @__PURE__ */ cn(
                "block select-none text-sm control-label",
                fieldFloatingLabelClasses,
                disabled && "text-disabled-foreground",
              ),
            }
          : fieldChromeClasses,
        fieldClassNames,
      )}
    />
  );
}
