import { Password as PasswordHeadless } from "../components/password";
import type { PasswordProps } from "../components/password";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses } from "./form";
import {
  fieldFrameClasses,
  fieldGroupClasses,
  fieldGroupDisabledClasses,
  fieldInputClasses,
  fieldInputDisabledClasses,
} from "./input";

export type { PasswordProps } from "@/ui";


const inputClasses = fieldInputClasses + " appearance-none peer";
const inputDisabledClasses = fieldInputDisabledClasses + " appearance-none peer";

const toggleLayoutClasses =
  "inline-flex size-11 -my-px shrink-0 items-center justify-center rounded-sm px-3";

const toggleClasses = /* @__PURE__ */ cn(toggleLayoutClasses, "cursor-pointer hover:bg-accent hover:text-accent-foreground");
const toggleDisabledClasses = /* @__PURE__ */ cn(toggleLayoutClasses, "pointer-events-none");

const toggleIconClasses = "flex-none size-4";


export const passwordShellClasses = /* @__PURE__ */ cn(fieldGroupClasses, fieldFrameClasses, "relative");
export const passwordShellDisabledClasses = /* @__PURE__ */ cn(fieldGroupDisabledClasses, fieldFrameClasses, "relative");

const passwordShellClassesByState = (disabled: boolean | undefined) =>
  disabled ? passwordShellDisabledClasses : passwordShellClasses;

const hintShellClasses =
  "pointer-events-none absolute -top-7 right-0 z-10 hidden pointer-fine:min-sm:flex opacity-0 peer-focus-visible:opacity-100";

export const passwordPartClasses = {
  root: inputClasses,
  toggle: toggleClasses,
  toggleIcon: toggleIconClasses,
  hint: hintShellClasses,
  hintKey: "kbd bg-muted text-muted-foreground",
};

export function Password({ className, classNames, disabled, ...props }: PasswordProps) {
  return (
    <PasswordHeadless
      {...props}
      disabled={disabled}
      fieldClassNames={fieldChromeClasses}
      className={/* @__PURE__ */ cn(passwordShellClassesByState(disabled), className)}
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
