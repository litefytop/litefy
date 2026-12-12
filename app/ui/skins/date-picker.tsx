import { DatePicker as DatePickerHeadless } from "../components/date-picker";
import type { DatePickerClassNames, DatePickerProps } from "../components/date-picker";
import { buttonInlineClasses } from "./button";
import { fieldClassesByState, fieldFloatingLabelClasses } from "./field";
import {
  calendarClasses,
  calendarInPanelClasses,
  calendarPanelWidthClasses,
  calendarPopoverWidthClasses,
} from "./calendar";
import { cn, mergeSlots, mergeStateSlots } from "../utils/cn";
import { pickerContentLayoutClasses } from "./picker";

export const datePickerClasses = {
  root: /* @__PURE__ */ cn(fieldClassesByState(false, "keyboard"), "cursor-pointer", "has-[[data-open]]:border-primary"),
  label: /* @__PURE__ */ cn("block select-none text-sm control-label", fieldFloatingLabelClasses),
  trigger:
    "min-h-field min-w-0 flex-1 flex cursor-pointer items-center border-0 bg-transparent ps-3 p-0 text-left font-field text-sm leading-5 text-foreground outline-none",
  icon: "inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] shrink-0 items-center justify-center text-foreground",
  text: "min-w-0 flex-1 truncate select-none",
  suffix: "flex h-full shrink-0 items-center",
  trailing: "flex h-full items-center justify-center",
  trailingClose: /* @__PURE__ */ cn(
    buttonInlineClasses,
    "mr-2 cursor-pointer text-foreground p-0 focus-visible:focus-ring",
    "pointer-events-auto size-7 min-h-0 min-w-0",
  ),
  /* 桌面双列（左 list + 右日历，33 紧凑档）；窄屏改单列纵向并把档位回 44 触控档。
     双列需 ~379px，窄视口折行会折出畸形窄栏，压缩格子救不了横向越界。 */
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
    "hover:bg-accent hover:text-accent-foreground",
    "disabled:cursor-not-allowed disabled:text-disabled-foreground",
    "[&_svg]:size-4 data-[selected=true]:font-strong",
    /* 窄屏横排 chip：无 hover 可依，命中边界靠描边显形；高度由 min-h-(--width-control) 承 */
    "max-sm:w-auto max-sm:shrink-0 max-sm:justify-center max-sm:whitespace-nowrap",
    "max-sm:rounded-sm max-sm:border-control max-sm:border-border max-sm:px-3",
  ),
  popover: /* @__PURE__ */ cn(pickerContentLayoutClasses, calendarPopoverWidthClasses, "p-3"),
  panel: /* @__PURE__ */ cn(calendarInPanelClasses, calendarPanelWidthClasses, "gap-y-1"),
  invalid: "text-xs text-destructive-independent",
};

const rootDisabledClasses = /* @__PURE__ */ cn(fieldClassesByState(true), "cursor-not-allowed");

const triggerDisabledClasses =
  "min-h-field min-w-0 flex-1 flex cursor-not-allowed items-center border-0 bg-transparent ps-3 p-0 text-left font-field text-sm leading-5 text-disabled-foreground outline-none";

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

/* 完整皮肤 props（字段壳 + calendar 子皮肤）——供组合皮肤（如重建的数据表格筛选面板）把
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
