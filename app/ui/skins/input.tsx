import { Input as InputHeadless } from "../components/input";
import type { InputProps } from "../components/input";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses, fieldFloatingLabelClasses } from "./field";
import {
  fieldAddonClasses,
  fieldClassesByState,
  fieldInputClasses,
  fieldInputDisabledClasses,
  fieldTrailingClasses,
} from "./field";

export type { InputProps } from "../components/input";

const inputPartClasses = {
  field: fieldClassesByState(false),
  root: fieldInputClasses,
  leading: fieldAddonClasses,
  trailing: fieldTrailingClasses,
};

export function Input({ className, classNames, disabled, label, leading, trailing, ...props }: InputProps) {
  const floating = Boolean(label);
  const fieldClassNames = {
    ...fieldChromeClasses,
    label: /* @__PURE__ */ cn(
      "block select-none text-sm control-label",
      floating && fieldFloatingLabelClasses,
      floating && disabled && "text-disabled-fg",
    ),
  };
  return (
    <InputHeadless
      {...props}
      label={label}
      disabled={disabled}
      leading={leading}
      trailing={trailing}
      fieldClassNames={fieldClassNames}
      classNames={mergeSlots(
        {
          ...inputPartClasses,
          field: fieldClassesByState(disabled),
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
          field: /* @__PURE__ */ cn(fieldClassesByState(disabled), classNames?.field, className),
        },
      )}
    />
  );
}
