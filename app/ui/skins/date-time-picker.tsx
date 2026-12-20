import { DateTimePicker as DateTimePickerHeadless } from "../components/date-time-picker";
import type { DateTimePickerClassNames, DateTimePickerProps } from "../components/date-time-picker";
import { buttonInlineClasses } from "./button";
import { fieldClassesByState, fieldLabelClasses, type FieldVariant } from "./field";
import {
  calendarClasses,
  calendarInPanelClasses,
  calendarPanelWidthClasses,
  calendarPopoverWidthClasses,
} from "./calendar";
import { cn, mergeSlots, mergeStateSlots } from "../utils/cn";
import { popoverPanelLayoutClasses } from "./popover";

export const dateTimePickerClasses = {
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
  popover: /* @__PURE__ */ cn(popoverPanelLayoutClasses, calendarPopoverWidthClasses, "p-3"),
  body: /* @__PURE__ */ cn(
    "[--width-control:2.0625rem]",
    "flex flex-row items-start gap-x-3",
  ),
  panel: /* @__PURE__ */ cn(calendarInPanelClasses, calendarPanelWidthClasses, "gap-y-1"),
  time: "flex shrink-0 items-start gap-x-1.5 pt-[calc(var(--height-control)+var(--spacing))]",
  timeColumn: "flex min-w-0 flex-col gap-y-1",
  timeHeader: "flex h-8 shrink-0 items-center justify-center text-xs font-label tracking-label case-label",
  timeList:
    "h-[calc(6*var(--width-control))] max-h-none w-11 shrink-0 overflow-auto overscroll-contain rounded-sm border-hair border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden outline-none focus-visible:focus-ring",
  timeListRoot: "m-0 p-0 list-none",
  timeOption: /* @__PURE__ */ cn(
    "flex min-h-(--width-control) cursor-pointer items-center justify-center text-sm font-field tabular-nums select-none",
    "not-data-[selected]:data-[highlighted=true]:bg-accent not-data-[selected]:data-[highlighted=true]:text-accent-fg",
    "data-[selected]:bg-primary data-[selected]:text-primary-fg",
    "data-[disabled]:cursor-not-allowed data-[disabled]:bg-disabled data-[disabled]:text-disabled-fg",
  ),
};

const rootDisabledClasses = (variant: FieldVariant) =>
  /* @__PURE__ */ cn(fieldClassesByState(true, "focus-within", variant), "cursor-not-allowed");

const triggerDisabledClasses =
  "min-h-field min-w-0 flex-1 flex cursor-not-allowed items-center border-0 bg-transparent ps-3 p-0 text-left font-field text-sm leading-5 text-disabled-fg outline-none";

const trailingCloseDisabledClasses = /* @__PURE__ */ cn(
  buttonInlineClasses,
  "inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] shrink-0 items-center justify-center p-0 pointer-events-none",
);

export function dateTimePickerFieldSkin(disabled?: boolean, variant: FieldVariant = "default"): typeof dateTimePickerClasses {
  if (!disabled) {
    return variant === "flat"
      ? {
          ...dateTimePickerClasses,
          root: /* @__PURE__ */ cn(
            fieldClassesByState(false, "keyboard", variant),
            "cursor-pointer",
            "has-[[data-open]]:border-primary",
          ),
          label: /* @__PURE__ */ fieldLabelClasses(undefined, undefined, variant),
        }
      : dateTimePickerClasses;
  }
  return {
        ...dateTimePickerClasses,
        label: /* @__PURE__ */ fieldLabelClasses(true, undefined, variant),
        root: rootDisabledClasses(variant),
        trigger: triggerDisabledClasses,
        icon: "inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] shrink-0 items-center justify-center text-disabled-fg",
        trailingClose: trailingCloseDisabledClasses,
      };
}

export function dateTimePickerSkinProps({
  disabled,
  className,
  classNames,
  variant = "default",
}: {
  disabled?: boolean;
  className?: string;
  classNames?: DateTimePickerClassNames;
  variant?: FieldVariant;
} = {}): DateTimePickerClassNames {
  const { calendar: calendarOverride, root: rootOverride, ...field } = classNames ?? {};
  const fieldSkin = dateTimePickerFieldSkin(disabled, variant);
  return {
    ...mergeSlots(fieldSkin, { ...field, root: /* @__PURE__ */ cn(fieldSkin.root, rootOverride, className) }),
    calendar: mergeStateSlots(calendarClasses, calendarOverride),
  };
}

export function DateTimePicker({
  className,
  classNames,
  disabled,
  variant = "default",
  ...props
}: DateTimePickerProps & { variant?: FieldVariant }) {
  return (
    <DateTimePickerHeadless
      {...props}
      disabled={disabled}
      classNames={dateTimePickerSkinProps({ disabled, className, classNames, variant })}
    />
  );
}