import { Textarea as TextareaHeadless } from "../components/textarea";
import type { TextareaProps } from "../components/textarea";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses, fieldFloatingLabelClasses } from "./form";

const fieldTextareaBaseClasses =
  "block w-full min-w-0 max-w-[20rem] min-h-20 resize-y rounded-md border-frame border-border px-3 py-3 motion-frame font-field";

const fieldTextareaCellLayoutClasses =
  "pt-4 pb-1 placeholder:text-transparent";

export const fieldTextareaClasses = /* @__PURE__ */ cn(
  fieldTextareaBaseClasses,
  "field-invalid bg-background text-foreground shadow-frame placeholder:text-foreground focus:outline-none focus:focus-ring",
);

export const fieldTextareaCellClasses = /* @__PURE__ */ cn(
  fieldTextareaBaseClasses,
  fieldTextareaCellLayoutClasses,
  "field-invalid bg-background text-foreground shadow-frame focus:outline-none focus:focus-ring",
);

export const fieldTextareaDisabledClasses = /* @__PURE__ */ cn(
  fieldTextareaBaseClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground shadow-frame placeholder:text-disabled-foreground",
);

export const fieldTextareaCellDisabledClasses = /* @__PURE__ */ cn(
  fieldTextareaBaseClasses,
  fieldTextareaCellLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground shadow-frame",
);

export function Textarea({ className, disabled, labelLayout, fieldClassNames, ...props }: TextareaProps) {
  const isCell = labelLayout === "cell";
  return (
    <TextareaHeadless
      {...props}
      labelLayout={labelLayout}
      disabled={disabled}
      className={/* @__PURE__ */ cn(
        disabled
          ? isCell ? fieldTextareaCellDisabledClasses : fieldTextareaDisabledClasses
          : isCell ? fieldTextareaCellClasses : fieldTextareaClasses,
        className,
      )}
      fieldClassNames={mergeSlots(
        isCell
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
