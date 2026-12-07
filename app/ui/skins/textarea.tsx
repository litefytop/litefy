import { Textarea as TextareaHeadless } from "../components/textarea";
import type { TextareaProps } from "../components/textarea";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses, fieldFloatingLabelClasses } from "./form";

const fieldTextareaBaseClasses =
  "block w-full min-w-0 max-w-[20rem] min-h-20 resize-y rounded-md border-frame border-border px-3 py-3 motion-frame font-field";

const fieldTextareaFloatingLayoutClasses =
  "pt-6 pb-1 placeholder:text-transparent";

export const fieldTextareaClasses = /* @__PURE__ */ cn(
  fieldTextareaBaseClasses,
  "field-invalid bg-background text-foreground shadow-frame placeholder:text-foreground focus:outline-none focus:focus-ring",
);

export const fieldTextareaFloatingClasses = /* @__PURE__ */ cn(
  fieldTextareaBaseClasses,
  fieldTextareaFloatingLayoutClasses,
  "field-invalid bg-background text-foreground shadow-frame focus:outline-none focus:focus-ring",
);

export const fieldTextareaDisabledClasses = /* @__PURE__ */ cn(
  fieldTextareaBaseClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground shadow-frame placeholder:text-disabled-foreground",
);

export const fieldTextareaFloatingDisabledClasses = /* @__PURE__ */ cn(
  fieldTextareaBaseClasses,
  fieldTextareaFloatingLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground shadow-frame",
);

export function Textarea({ className, disabled, label, fieldClassNames, ...props }: TextareaProps) {
  const floating = label !== undefined;
  return (
    <TextareaHeadless
      {...props}
      disabled={disabled}
      className={/* @__PURE__ */ cn(
        disabled
          ? floating ? fieldTextareaFloatingDisabledClasses : fieldTextareaDisabledClasses
          : floating ? fieldTextareaFloatingClasses : fieldTextareaClasses,
        className,
      )}
      fieldClassNames={mergeSlots(
        floating
          ? {
              ...fieldChromeClasses,
              label: disabled
                ? /* @__PURE__ */ cn(fieldChromeClasses.label, fieldFloatingLabelClasses, "text-disabled-foreground")
                : /* @__PURE__ */ cn(fieldChromeClasses.label, fieldFloatingLabelClasses),
            }
          : fieldChromeClasses,
        fieldClassNames,
      )}
    />
  );
}
