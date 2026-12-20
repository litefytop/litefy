import { Textarea as TextareaHeadless } from "../components/textarea";
import type { TextareaProps } from "../components/textarea";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClassesFrom, fieldLabelClasses } from "./field";
import { fieldClassesByState, type FieldVariant } from "./field";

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

export function Textarea({
  className,
  disabled,
  label,
  fieldClassNames,
  variant = "default",
  ...props
}: TextareaProps & { variant?: FieldVariant }) {
  const valueClasses = disabled ? fieldTextareaDisabledClasses : fieldTextareaClasses;
  return (
    <TextareaHeadless
      {...props}
      disabled={disabled}
      label={label}
      className={className}
      classNames={{
        field: /* @__PURE__ */ cn(
          fieldClassesByState(disabled, "focus-within", variant),
          "items-start min-h-20 resize-y max-w-none",
          className,
        ),
        root: valueClasses,
      }}
      fieldClassNames={mergeSlots(
        {
          ...fieldChromeClassesFrom(variant),
          root: /* @__PURE__ */ cn(fieldChromeClassesFrom(variant).root, "max-w-none"),
          label: fieldLabelClasses(disabled, true, variant),
        },
        fieldClassNames,
      )}
    />
  );
}
