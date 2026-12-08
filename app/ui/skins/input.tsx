import { Input as InputHeadless } from "../components/input";
import type { InputProps } from "../components/input";
import { cn, mergeSlots } from "../utils/cn";
import {
  fieldChromeClasses,
  fieldFloatingLabelClasses,
  fieldFloatingLabelPinnedClasses,
} from "./form";

export type { InputProps } from "@/ui";

export const fieldGroupBaseClasses =
  "relative flex min-h-control w-full min-w-0 max-w-[20rem] items-center motion-frame";

export const fieldGroupFaceClasses =
  "bg-background text-foreground shadow-frame focus-within:focus-ring field-invalid";

/* Notched outline (MUI fieldset style): the fieldset owns the border, its
   invisible legend opens the gap the floated label nests into. Legend text is
   a hidden copy of the label — the notch auto-sizes to the label, no
   measurement. With no label the legend stays collapsed and the outline is
   continuous; no slot is reserved either way. */
export const fieldNotchClasses =
  "pointer-events-none absolute inset-0 -top-2 m-0 min-w-0 rounded-md border-frame border-border px-2 borderless:border-0";

export const fieldNotchLegendClasses =
  "float-none h-2 max-w-0.01 overflow-hidden whitespace-nowrap px-0 text-sm leading-4 transition-[max-width] duration-sm ease-frame " +
  "[&>span]:inline-block [&>span]:invisible [&>span]:px-1.5 " +
  "[&:has(+*~*~_input:not(:placeholder-shown))]:max-w-full " +
  "[&:has(~_input:not(:placeholder-shown))]:max-w-full " +
  "[&:has(~_input:focus)]:max-w-full";

export const fieldGroupClasses = /* @__PURE__ */ cn(
  fieldGroupBaseClasses,
  "cursor-text",
  fieldGroupFaceClasses,
);

export const fieldGroupDisabledClasses = /* @__PURE__ */ cn(
  fieldGroupBaseClasses,
  "cursor-not-allowed select-none bg-disabled text-disabled-foreground shadow-frame",
);

export const fieldNotchDisabledClasses = /* @__PURE__ */ cn(fieldNotchClasses, "border-border");

/* Shared frame chrome for field hosts without a fieldset notch (Password,
   MultiSelect, DatePicker, Combobox, FilterCombobox): rounded corners and the
   outline live on the shell itself. Hosts with a fieldset (Input, Number field
   mode) must NOT stack it — the fieldset owns the border there. */
export const fieldFrameClasses =
  "rounded-md border-frame border-border borderless:border-0";

const fieldGroupClassesByState = (disabled: boolean | undefined) =>
  disabled ? fieldGroupDisabledClasses : fieldGroupClasses;

const fieldInputLayoutClasses =
  "min-w-0 grow basis-0 self-stretch border-0 px-3 focus:outline-hidden " +
  "font-field placeholder:font-field selection:bg-primary selection:text-primary-foreground";

export const fieldInputClasses = /* @__PURE__ */ cn(
  fieldInputLayoutClasses,
  "placeholder:text-inherit",
);

export const fieldInputFloatingClasses = /* @__PURE__ */ cn(
  fieldInputLayoutClasses,
  "pt-4 pb-1 placeholder:text-transparent",
);

export const fieldInputDisabledClasses = /* @__PURE__ */ cn(
  fieldInputLayoutClasses,
  "pointer-events-none placeholder:text-inherit",
);

export const fieldInputFloatingDisabledClasses = /* @__PURE__ */ cn(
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

/* With a floating label the value text drops into the lower band (pt-4 pb-1),
   so the addons drop with it — centered icon else grazes the floated label
   above. Width never enters the calculation. */
export const fieldAddonFloatingClasses = "pt-4 pb-1";

export const fieldHintClasses =
  "pointer-events-none absolute -top-7 right-0 z-10 flex items-center gap-x-1 text-nowrap " +
  "rounded-sm border-frame border-border bg-background text-foreground px-2 py-1 text-xs/4 tracking-label case-label opacity-0 shadow-subtle " +
  "peer-focus-visible:opacity-100";

export const inputPartClasses = {
  group: fieldGroupClasses,
  notch: fieldNotchClasses,
  notchLegend: fieldNotchLegendClasses,
  root: fieldInputClasses,
  leading: fieldAddonClasses,
  trailing: fieldTrailingClasses,
};

export function Input({ className, classNames, disabled, label, leading, ...props }: InputProps) {
  const floating = Boolean(label);
  const fieldClassNames = {
    ...fieldChromeClasses,
    label: /* @__PURE__ */ cn(
      fieldChromeClasses.label,
      floating && fieldFloatingLabelClasses,
      leading && fieldFloatingLabelPinnedClasses,
      floating && disabled && "text-disabled-foreground",
    ),
  };
  return (
    <InputHeadless
      {...props}
      label={label}
      disabled={disabled}
      leading={leading}
      fieldClassNames={fieldClassNames}
      classNames={mergeSlots(
        {
          ...inputPartClasses,
          group: fieldGroupClasses,
          notch: disabled ? fieldNotchDisabledClasses : fieldNotchClasses,
          notchLegend: fieldNotchLegendClasses,
          root: disabled
            ? floating
              ? fieldInputFloatingDisabledClasses
              : fieldInputDisabledClasses
            : floating
              ? fieldInputFloatingClasses
              : fieldInputClasses,
          leading: floating
            ? /* @__PURE__ */ cn(fieldAddonClasses, fieldAddonFloatingClasses)
            : fieldAddonClasses,
          trailing: floating
            ? /* @__PURE__ */ cn(fieldTrailingClasses, fieldAddonFloatingClasses)
            : fieldTrailingClasses,
        },
        {
          ...classNames,
          group: /* @__PURE__ */ cn(
            fieldGroupClassesByState(disabled),
            classNames?.group,
            className,
          ),
        },
      )}
    />
  );
}
