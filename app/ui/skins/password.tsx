import { Password as PasswordHeadless } from "../components/password";
import type { PasswordProps } from "../components/password";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClassesFrom, fieldLabelClasses } from "./field";
import {
  fieldClassesByState,
  fieldInputClasses,
  fieldInputDisabledClasses,
  type FieldVariant,
} from "./field";

export type { PasswordProps } from "../components/password";

const hintKeyClasses = "kbd bg-muted text-muted-fg";
const hintTooltipClasses = /* @__PURE__ */ cn(
  "pointer-events-none m-0 border-0 bg-transparent p-0",
  "items-center gap-x-2 text-xs text-foreground",
  "hidden pointer-fine:min-sm:[&:popover-open]:flex",
);

const inputClasses = fieldInputClasses + " appearance-none";
const inputDisabledClasses = fieldInputDisabledClasses + " appearance-none";

const toggleLayoutClasses =
  "inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] -my-px shrink-0 items-center justify-center rounded-sm px-3";

const toggleClasses = /* @__PURE__ */ cn(toggleLayoutClasses, "cursor-pointer");
const toggleDisabledClasses = /* @__PURE__ */ cn(toggleLayoutClasses, "pointer-events-none");

const toggleIconClasses = "flex-none size-4";

export const passwordShellClasses = /* @__PURE__ */ fieldClassesByState(false);
export const passwordShellDisabledClasses = /* @__PURE__ */ fieldClassesByState(true);

export const passwordPartClasses = {
  root: inputClasses,
  toggle: toggleClasses,
  toggleIcon: toggleIconClasses,
  hint: hintTooltipClasses,
  hintKey: hintKeyClasses,
};

export function Password({
  className,
  classNames,
  disabled,
  label,
  variant = "default",
  ...props
}: PasswordProps & { variant?: FieldVariant }) {
  return (
    <PasswordHeadless
      {...props}
      disabled={disabled}
      label={label}
      fieldClassNames={mergeSlots(
        {
          ...fieldChromeClassesFrom(variant),
          label: fieldLabelClasses(disabled, undefined, variant),
        },
        props.fieldClassNames,
      )}
      className={/* @__PURE__ */ cn(fieldClassesByState(disabled, "focus-within", variant), className)}
      classNames={mergeSlots(
        {
          ...passwordPartClasses,
          root: disabled ? inputDisabledClasses : inputClasses,
          toggle: disabled ? toggleDisabledClasses : toggleClasses,
        },
        classNames,
      )}
    />
  );
}
