import { Textarea as TextareaHeadless, type TextareaProps } from "@/ui";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses, fieldFloatingLabelClasses } from "./form";

const fieldTextareaBaseClasses =
  "block w-full min-w-0 max-w-[20rem] min-h-20 resize-y rounded-md border-frame border-border px-3 py-3 motion-frame font-field";

const fieldTextareaCellLayoutClasses =
  "pt-4 pb-1 placeholder:text-transparent";

export const fieldTextareaClasses = cn(
  fieldTextareaBaseClasses,
  "field-invalid bg-background text-foreground shadow-frame placeholder:text-foreground focus:outline-none focus:focus-ring",
);

export const fieldTextareaCellClasses = cn(
  fieldTextareaBaseClasses,
  fieldTextareaCellLayoutClasses,
  "field-invalid bg-background text-foreground shadow-frame focus:outline-none focus:focus-ring",
);

export const fieldTextareaDisabledClasses = cn(
  fieldTextareaBaseClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground shadow-frame placeholder:text-disabled-foreground",
);

export const fieldTextareaCellDisabledClasses = cn(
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
      className={cn(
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
                ? cn(fieldChromeClasses.label, fieldFloatingLabelClasses, "text-disabled-foreground")
                : cn(fieldChromeClasses.label, fieldFloatingLabelClasses),
            }
          : fieldChromeClasses,
        fieldClassNames,
      )}
    />
  );
}
