import { Select as SelectHeadless } from "../components/select";
import type { SelectProps } from "../components/select";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses } from "./form";
import { listBoxOptionHoverClasses } from "./listbox";

export type { SelectProps } from "../components/select";

const triggerLayoutClasses =
  "flex h-control w-full min-w-0 max-w-[20rem] items-center justify-between gap-x-2";
const triggerFaceClasses =
  "relative rounded-md border-frame border-border bg-background text-foreground px-control-x text-sm/5 font-field shadow-base";
const triggerStateClasses = "motion-frame focus-visible:focus-ring";

const triggerClasses = /* @__PURE__ */ cn(
  triggerLayoutClasses,
  triggerFaceClasses,
  triggerStateClasses,
  "cursor-pointer",
);

const triggerDisabledClasses = /* @__PURE__ */ cn(
  triggerLayoutClasses,
  "rounded-md border-frame border-border bg-disabled px-control-x text-sm leading-5 font-field text-disabled-foreground shadow-frame cursor-not-allowed",
);

/* 浮动标签态：label 沉在值位当占位，聚焦 / 有值时上浮缩小；空档时值文案隐藏让位。 */
const floatTriggerClasses = /* @__PURE__ */ cn(
  "relative flex h-control w-full min-w-0 max-w-[20rem] items-center",
  triggerFaceClasses,
  triggerStateClasses,
  "cursor-pointer",
);
const floatTriggerDisabledClasses = /* @__PURE__ */ cn(
  "relative flex h-control w-full min-w-0 max-w-[20rem] items-center",
  "rounded-md border-frame border-border bg-disabled px-control-x text-sm leading-5 font-field text-disabled-foreground shadow-frame cursor-not-allowed",
);

const floatTriggerLabelClasses =
  "absolute start-3 top-1 z-10 origin-left max-w-[calc(100%-3rem)] truncate text-sm leading-5 text-muted-foreground " +
  "translate-y-2 transition-[translate,scale] duration-sm ease-frame " +
  "data-[float=up]:translate-y-0 data-[float=up]:scale-75";
const floatTriggerLabelDisabledClasses = /* @__PURE__ */ cn(
  floatTriggerLabelClasses,
  "text-disabled-foreground",
);

const valueClasses = "truncate";
const floatValueClasses = "min-w-0 flex-1 translate-y-1.5 truncate data-empty:opacity-0";

const chevronClasses = "size-4 shrink-0 transition-transform duration-sm data-[open=true]:rotate-180";

const panelClasses =
  "w-full min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))] max-h-64 overflow-y-auto rounded-md border-frame border-border bg-popover " +
  "text-foreground shadow-elevated p-[var(--radius-md)]";

const labelClasses = "flex h-control items-center px-3 control-text text-foreground";

const emptyClasses = "px-3 py-2 text-sm leading-5 text-foreground";

const optionBaseClasses = "flex h-control items-center cursor-pointer select-none px-3 text-sm leading-5";
const optionStateClasses = "data-[selected=true]:font-strong";

const optionClasses = /* @__PURE__ */ cn(optionBaseClasses, listBoxOptionHoverClasses, optionStateClasses);

const defaultSlots = {
  trigger: triggerClasses,
  value: valueClasses,
  chevron: chevronClasses,
  panel: panelClasses,
  label: labelClasses,
  option: optionClasses,
  empty: emptyClasses,
};

const floatSlots = (disabled?: boolean) => ({
  trigger: disabled ? floatTriggerDisabledClasses : floatTriggerClasses,
  triggerLabel: disabled ? floatTriggerLabelDisabledClasses : floatTriggerLabelClasses,
  value: floatValueClasses,
  chevron: chevronClasses,
  panel: panelClasses,
  label: labelClasses,
  option: optionClasses,
  empty: emptyClasses,
});

export const selectClasses = {
  ...defaultSlots,
  triggerLabel: floatTriggerLabelClasses,
};

export function Select({ className, classNames, label, disabled, ...props }: SelectProps) {
  const hasLabel = label !== null && label !== undefined;
  const slots = hasLabel ? floatSlots(disabled) : defaultSlots;
  const trigger = disabled && !hasLabel ? triggerDisabledClasses : slots.trigger;
  return (
    <SelectHeadless
      {...props}
      fieldClassNames={fieldChromeClasses}
      disabled={disabled}
      className={/* @__PURE__ */ cn(trigger, className)}
      label={label ?? undefined}
      classNames={mergeSlots(slots, classNames)}
    />
  );
}
