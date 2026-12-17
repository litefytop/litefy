import { DatePicker as DatePickerHeadless } from "../components/date-picker";
import type { DatePickerClassNames, DatePickerProps } from "../components/date-picker";
import { buttonInlineClasses } from "./button";
import { fieldClassesByState, fieldLabelClasses } from "./field";
import {
  calendarClasses,
  calendarInPanelClasses,
  calendarPanelWidthClasses,
  calendarPopoverWidthClasses,
} from "./calendar";
import { cn, mergeSlots, mergeStateSlots } from "../utils/cn";
import { popoverPanelLayoutClasses } from "./popover";

export const datePickerClasses = {
  root: /* @__PURE__ */ cn(fieldClassesByState(false, "keyboard"), "cursor-pointer", "has-[[data-open]]:border-primary"),
  label: /* @__PURE__ */ fieldLabelClasses(),
  trigger:
    "min-h-field min-w-0 flex-1 flex cursor-pointer items-center border-0 bg-transparent ps-3 p-0 text-left font-field text-sm leading-5 text-foreground outline-none",
  icon: "inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] shrink-0 items-center justify-center text-foreground",
  text: "min-w-0 flex-1 truncate select-none",
  suffix: "flex h-full shrink-0 items-center",
  trailing: "flex h-full items-center justify-center",
  trailingClose: /* @__PURE__ */ cn(
    buttonInlineClasses,
    "pointer-events-auto inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] shrink-0 cursor-pointer items-center justify-center p-0 text-foreground outline-none",
  ),
  presets: /* @__PURE__ */ cn(
    "[--width-control:2.0625rem] max-sm:[--width-control:var(--height-control)]",
    "flex flex-row flex-wrap items-start gap-x-3",
    "max-sm:flex-col max-sm:gap-y-3",
  ),
  presetList: /* @__PURE__ */ cn(
    "flex w-28 min-w-28 shrink-0 flex-col items-stretch",
    "max-sm:w-full max-sm:min-w-0 max-sm:flex-row max-sm:gap-x-1.5 max-sm:overflow-x-auto",
  ),
  preset: /* @__PURE__ */ cn(
    "flex min-h-(--width-control) w-full cursor-pointer items-center gap-x-2 rounded px-2 text-left text-sm text-foreground",
    "hover:bg-accent hover:text-accent-fg",
    "disabled:cursor-not-allowed disabled:text-disabled-fg",
    "[&_svg]:size-4 data-[selected=true]:font-strong",
    "max-sm:w-auto max-sm:shrink-0 max-sm:justify-center max-sm:whitespace-nowrap",
    "max-sm:rounded-sm max-sm:border-control max-sm:border-border max-sm:px-3",
  ),
  popover: /* @__PURE__ */ cn(popoverPanelLayoutClasses, calendarPopoverWidthClasses, "p-3"),
  panel: /* @__PURE__ */ cn(calendarInPanelClasses, calendarPanelWidthClasses, "gap-y-1"),
  invalid: "text-xs text-destructive-independent",
};

const rootDisabledClasses = /* @__PURE__ */ cn(fieldClassesByState(true), "cursor-not-allowed");

const triggerDisabledClasses =
  "min-h-field min-w-0 flex-1 flex cursor-not-allowed items-center border-0 bg-transparent ps-3 p-0 text-left font-field text-sm leading-5 text-disabled-fg outline-none";

const trailingCloseDisabledClasses = /* @__PURE__ */ cn(
  buttonInlineClasses,
  "inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] shrink-0 items-center justify-center p-0 pointer-events-none",
);

export function datePickerFieldSkin(disabled?: boolean): typeof datePickerClasses {
  return disabled
    ? {
        ...datePickerClasses,
        label: /* @__PURE__ */ fieldLabelClasses(true),
        root: rootDisabledClasses,
        trigger: triggerDisabledClasses,
        icon: "inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] shrink-0 items-center justify-center text-disabled-fg",
        trailingClose: trailingCloseDisabledClasses,
      }
    : datePickerClasses;
}

export function datePickerSkinProps({
  disabled,
  className,
  classNames,
}: {
  disabled?: boolean;
  className?: string;
  classNames?: DatePickerClassNames;
} = {}): DatePickerClassNames {
  const { calendar: calendarOverride, root: rootOverride, ...field } = classNames ?? {};
  const fieldSkin = datePickerFieldSkin(disabled);
  return {
    ...mergeSlots(fieldSkin, { ...field, root: /* @__PURE__ */ cn(fieldSkin.root, rootOverride, className) }),
    calendar: mergeStateSlots(calendarClasses, calendarOverride),
  };
}

export function DatePicker({ className, classNames, disabled, ...props }: DatePickerProps) {
  return (
    <DatePickerHeadless
      {...props}
      disabled={disabled}
      classNames={datePickerSkinProps({ disabled, className, classNames })}
    />
  );
}
