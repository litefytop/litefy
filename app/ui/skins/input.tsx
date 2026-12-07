import { Input as InputHeadless } from "../components/input";
import type { InputProps } from "../components/input";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses, fieldFloatingLabelClasses } from "./form";

export type { InputProps } from "@/ui";


export const fieldGroupBaseClasses =
  "relative flex min-h-control w-full min-w-0 max-w-[20rem] items-center rounded-md border-frame motion-frame borderless:border-0";

export const fieldGroupFaceClasses =
  "border-border bg-background text-foreground shadow-frame focus-within:focus-ring field-invalid";

export const fieldGroupClasses = /* @__PURE__ */ cn(
  fieldGroupBaseClasses,
  "cursor-text",
  fieldGroupFaceClasses,
);

export const fieldGroupDisabledClasses = /* @__PURE__ */ cn(
  fieldGroupBaseClasses,
  "cursor-not-allowed select-none border-border bg-disabled text-disabled-foreground shadow-frame",
);

const fieldGroupClassesByState = (disabled: boolean | undefined) =>
  disabled ? fieldGroupDisabledClasses : fieldGroupClasses;


const fieldInputLayoutClasses =
  "min-w-0 grow basis-0 self-stretch border-0 px-3 focus:outline-hidden " +
  "font-field placeholder:font-field selection:bg-primary selection:text-primary-foreground";

export const fieldInputClasses = /* @__PURE__ */ cn(
  fieldInputLayoutClasses,
  "placeholder:text-inherit",
);

export const fieldInputCellClasses = /* @__PURE__ */ cn(
  fieldInputLayoutClasses,
  "pt-4 pb-1 placeholder:text-transparent",
);

export const fieldInputDisabledClasses = /* @__PURE__ */ cn(
  fieldInputLayoutClasses,
  "pointer-events-none placeholder:text-inherit",
);

const fieldInputCellDisabledClasses = /* @__PURE__ */ cn(
  fieldInputLayoutClasses,
  "pointer-events-none pt-4 pb-1 placeholder:text-transparent",
);

export const fieldAddonClasses =
  "inline-flex min-h-11 min-w-11 -my-px shrink-0 items-center justify-center px-3";

/* The trailing addon yields FIRST when the row runs out of width (suffix, then
   content, never the leading icon) — shrinkable and clipping, while the input
   area holds the leftover space via grow basis-0. */
export const fieldTrailingClasses =
  "inline-flex min-h-11 min-w-11 -my-px items-center justify-center overflow-hidden px-3";


export const fieldHintClasses =
  "pointer-events-none absolute -top-7 right-0 z-10 flex items-center gap-x-1 text-nowrap " +
  "rounded-sm border-frame border-border bg-background text-foreground px-2 py-1 text-xs/4 tracking-label case-label opacity-0 shadow-subtle " +
  "peer-focus-visible:opacity-100";


export const inputPartClasses = {
  group: fieldGroupClasses,
  root: fieldInputClasses,
  leading: fieldAddonClasses,
  trailing: fieldTrailingClasses,
};

export function Input({ className, classNames, disabled, labelLayout, leading, ...props }: InputProps) {
  const fieldClassNames = {
    ...fieldChromeClasses,
    label: /* @__PURE__ */ cn(
      fieldChromeClasses.label,
      labelLayout === "cell" && !disabled && fieldFloatingLabelClasses,
      labelLayout === "cell" && leading && "start-14",
      labelLayout === "cell" && disabled && "text-disabled-foreground",
    ),
  };
  return (
    <InputHeadless
      {...props}
      disabled={disabled}
      labelLayout={labelLayout}
      leading={leading}
      fieldClassNames={fieldClassNames}
      classNames={mergeSlots(
        {
          ...inputPartClasses,
          group: disabled ? fieldGroupDisabledClasses : fieldGroupClasses,
          root: disabled
            ? labelLayout === "cell" ? fieldInputCellDisabledClasses : fieldInputDisabledClasses
            : labelLayout === "cell" ? fieldInputCellClasses : fieldInputClasses,
        },
        {
          ...classNames,
          group: /* @__PURE__ */ cn(fieldGroupClassesByState(disabled), classNames?.group, className),
        },
      )}
    />
  );
}
