import { Input as InputHeadless } from "../components/input";
import type { InputProps } from "../components/input";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClassesFrom, fieldLabelClasses } from "./field";
import {
  fieldAddonClasses,
  fieldClassesByState,
  fieldInputClasses,
  fieldInputDisabledClasses,
  fieldTrailingClasses,
  type FieldVariant,
} from "./field";

export type { InputProps } from "../components/input";

const inputPartClasses = {
  field: fieldClassesByState(false),
  root: fieldInputClasses,
  leading: fieldAddonClasses,
  trailing: fieldTrailingClasses,
};

export function Input({
  className,
  classNames,
  disabled,
  label,
  leading,
  trailing,
  fieldClassNames,
  variant = "default",
  ...props
}: InputProps & { variant?: FieldVariant }) {
  const floating = Boolean(label);
  return (
    <InputHeadless
      {...props}
      label={label}
      disabled={disabled}
      leading={leading}
      trailing={trailing}
      fieldClassNames={mergeSlots(
        {
          ...fieldChromeClassesFrom(variant),
          label: fieldLabelClasses(disabled, undefined, variant),
        },
        fieldClassNames,
      )}
      classNames={mergeSlots(
        {
          ...inputPartClasses,
          field: fieldClassesByState(disabled, "focus-within", variant),
          root: disabled ? fieldInputDisabledClasses : fieldInputClasses,
          leading: floating
            ? fieldAddonClasses
            : fieldAddonClasses,
          trailing: floating
            ? fieldTrailingClasses
            : fieldTrailingClasses,
        },
        {
          ...classNames,
          field: /* @__PURE__ */ cn(
            fieldClassesByState(disabled, "focus-within", variant),
            classNames?.field,
            className,
          ),
        },
      )}
    />
  );
}
