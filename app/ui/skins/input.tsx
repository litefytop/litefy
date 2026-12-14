import { Input as InputHeadless } from "../components/input";
import type { InputProps } from "../components/input";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses, fieldFloatingLabelClasses } from "./field";
import {
  compactHeightClasses,
  fieldAddonClasses,
  fieldClassesByState,
  fieldInputClasses,
  fieldInputDisabledClasses,
  fieldTrailingClasses,
} from "./field";

export type { InputProps } from "../components/input";

export type InputSize = "regular" | "compact";

export type InputSkinProps = Omit<InputProps, "size"> & { size?: InputSize };

/* 紧凑档（用户定 2026-12-10）：不圆角 + 28px 双令牌，与紧凑按钮 h-7 齐高；只换几何 */
const compactFieldClasses = /* @__PURE__ */ cn("rounded-none", compactHeightClasses);

const inputPartClasses = {
  field: fieldClassesByState(false),
  root: fieldInputClasses,
  leading: fieldAddonClasses,
  trailing: fieldTrailingClasses,
};

export function Input({ className, classNames, disabled, label, leading, trailing, size = "regular", ...props }: InputSkinProps) {
  const floating = Boolean(label);
  const compact = size === "compact";
  const fieldClassNames = {
    ...fieldChromeClasses,
    label: /* @__PURE__ */ cn(
      "block select-none text-sm control-label",
      floating && fieldFloatingLabelClasses,
      floating && disabled && "text-disabled-foreground",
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
          field: /* @__PURE__ */ cn(fieldClassesByState(disabled), compact && compactFieldClasses, classNames?.field, className),
        },
      )}
    />
  );
}
