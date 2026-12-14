import { Password as PasswordHeadless } from "../components/password";
import type { PasswordProps } from "../components/password";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses, fieldFloatingLabelClasses } from "./field";
import {
  fieldClassesByState,
  fieldInputClasses,
  fieldInputDisabledClasses,
} from "./field";

export type { PasswordProps } from "../components/password";

/* 键帽配色与 tooltip 浮泡串本皮肤自答（提示串归消费方，用户定 2026-12-14） */
const hintKeyClasses = "kbd bg-muted text-muted-foreground";
const hintTooltipClasses = /* @__PURE__ */ cn(
  "pointer-events-none m-0 border-0 bg-transparent p-0",
  "items-center gap-x-2 text-xs text-foreground",
  "hidden pointer-fine:min-sm:[&:popover-open]:flex",
);

const inputClasses = fieldInputClasses + " appearance-none";
const inputDisabledClasses = fieldInputDisabledClasses + " appearance-none";

const toggleLayoutClasses =
  "inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] -my-px shrink-0 items-center justify-center rounded-sm px-3";

const toggleClasses = /* @__PURE__ */ cn(
  toggleLayoutClasses,
  "cursor-pointer hover:bg-accent hover:text-accent-foreground",
);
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

export function Password({ className, classNames, disabled, label, ...props }: PasswordProps) {
  const floating = Boolean(label);
  return (
    <PasswordHeadless
      {...props}
      disabled={disabled}
      label={label}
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
        props.fieldClassNames,
      )}
      className={/* @__PURE__ */ cn(fieldClassesByState(disabled), className)}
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
