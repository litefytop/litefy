import { Password as PasswordHeadless } from "../components/password";
import type { PasswordProps } from "../components/password";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses, fieldFloatingLabelClasses } from "./field";
import {
  fieldClassesByState,
  fieldInputClasses,
  fieldInputDisabledClasses,
} from "./field";

export type { PasswordProps } from "@/ui";

const inputClasses = fieldInputClasses + " appearance-none peer";
const inputDisabledClasses = fieldInputDisabledClasses + " appearance-none peer";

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

const hintShellClasses =
  "pointer-events-none absolute -top-7 right-0 z-10 hidden pointer-fine:min-sm:flex opacity-0 peer-focus-visible:opacity-100";

export const passwordPartClasses = {
  root: inputClasses,
  toggle: toggleClasses,
  toggleIcon: toggleIconClasses,
  hint: hintShellClasses,
  hintKey: "kbd bg-muted text-muted-foreground",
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
