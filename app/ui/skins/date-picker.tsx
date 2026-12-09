import { DatePicker as DatePickerHeadless } from "../components/date-picker";
import type { DatePickerClassNames, DatePickerProps } from "../components/date-picker";
import { buttonInlineClasses } from "./button";
import { fieldFrameClasses, fieldBaseClasses, fieldDisabledClasses } from "./field";
import {
  calendarClasses,
  calendarInPanelClasses,
  calendarPanelWidthClasses,
  calendarPopoverWidthClasses,
} from "./calendar";
import { cn, mergeSlots, mergeStateSlots } from "../utils/cn";
import { pickerContentLayoutClasses } from "./picker";

export const datePickerClasses = {
  root: /* @__PURE__ */ cn(fieldBaseClasses, fieldFrameClasses, "text-foreground focus-within:focus-ring field-invalid"),
  trigger:
    "min-h-field min-w-0 flex-1 flex cursor-pointer items-center gap-x-1 border-0 bg-transparent p-0 text-left font-field text-sm leading-5 text-foreground outline-none focus-visible:outline-hidden",
  icon: "inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] shrink-0 items-center justify-center text-foreground",
  text: "min-w-0 flex-1 truncate pr-1 select-none",
  trailing: "flex h-full items-center justify-center",
  trailingClose: /* @__PURE__ */ cn(
    buttonInlineClasses,
    "mr-2 cursor-pointer text-foreground p-0 focus-visible:focus-ring",
    "pointer-events-auto size-7 min-h-0 min-w-0",
  ),
  presets: /* @__PURE__ */ cn(
    "[--width-control:2.0625rem]",
    "flex flex-row flex-wrap items-start gap-x-3",
  ),
  presetList: "flex w-28 min-w-28 shrink-0 flex-col items-stretch",
  preset: /* @__PURE__ */ cn(
    "flex min-h-(--width-control) w-full cursor-pointer items-center gap-x-2 rounded px-2 text-left text-sm text-foreground",
    "hover:bg-accent hover:text-accent-foreground",
    "disabled:cursor-not-allowed disabled:text-disabled-foreground",
    "[&_svg]:size-4 data-[selected=true]:font-strong",
  ),
  popover: /* @__PURE__ */ cn(pickerContentLayoutClasses, calendarPopoverWidthClasses, "p-3"),
  panel: /* @__PURE__ */ cn(calendarInPanelClasses, calendarPanelWidthClasses, "gap-y-1"),
  invalid: "text-xs text-destructive-independent",
};

const rootDisabledClasses = /* @__PURE__ */ cn(fieldDisabledClasses, fieldFrameClasses);

const triggerDisabledClasses =
  "min-h-field min-w-0 flex-1 flex cursor-not-allowed items-center gap-x-1 border-0 bg-transparent p-0 text-left font-field text-sm leading-5 text-disabled-foreground outline-none focus-visible:outline-hidden";

const trailingCloseDisabledClasses = /* @__PURE__ */ cn(
  buttonInlineClasses,
  "mr-2 p-0 pointer-events-none",
  "size-7 min-h-0 min-w-0",
);

export function datePickerFieldSkin(disabled?: boolean): typeof datePickerClasses {
  return disabled
    ? {
        ...datePickerClasses,
        root: rootDisabledClasses,
        trigger: triggerDisabledClasses,
        icon: "inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] shrink-0 items-center justify-center text-disabled-foreground",
        trailingClose: trailingCloseDisabledClasses,
      }
    : datePickerClasses;
}

/* 完整皮肤 props（字段壳 + calendar 子皮肤）——供组合皮肤（如 DataTable 的筛选面板）把
   DatePicker 作为 headless 内嵌件时整体注入，避免日历层裸奔成零样式。 */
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
