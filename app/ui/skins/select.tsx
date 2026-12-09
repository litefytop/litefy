import { Select as SelectHeadless } from "../components/select";
import type { SelectProps } from "../components/select";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses, fieldFloatingLabelClasses } from "./field";
import {
  fieldClassesByState,
  fieldTrailingClasses,
} from "./field";
import { listBoxOptionHoverClasses } from "./listbox";

export type { SelectProps } from "../components/select";

const triggerClasses =
  "flex h-control w-full min-w-0 items-center border-0 bg-transparent px-3 text-left " +
  "font-field text-sm leading-5 outline-none";
const triggerDisabledClasses = /* @__PURE__ */ cn(triggerClasses, "cursor-not-allowed");

const valueClasses = "min-w-0 flex-1 truncate";
const floatValueClasses = /* @__PURE__ */ cn(
  valueClasses,
  "data-empty:opacity-0",
);
const chevronClasses = "size-4 shrink-0 transition-transform duration-sm data-[open=true]:rotate-180";

const panelClasses =
  "w-full min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))] max-h-64 overflow-y-auto rounded-md " +
  "border-frame border-border bg-popover text-popover-foreground shadow-elevated p-[var(--radius-md)]";

const labelClasses = "flex h-control items-center px-3 control-text text-foreground";
const emptyClasses = "px-3 py-2 text-sm leading-5 text-foreground";
const optionBaseClasses = "flex h-control cursor-pointer select-none items-center px-3 text-sm leading-5";
const optionClasses = /* @__PURE__ */ cn(
  optionBaseClasses,
  listBoxOptionHoverClasses,
  "data-[selected=true]:font-strong",
);

const defaultSlots = {
  trigger: triggerClasses,
  value: valueClasses,
  chevron: chevronClasses,
  panel: panelClasses,
  label: labelClasses,
  option: optionClasses,
  empty: emptyClasses,
};

export const selectClasses = defaultSlots;

export function Select({ className, classNames, label, disabled, fieldClassNames, ...props }: SelectProps) {
  const hasLabel = label !== null && label !== undefined;
  return (
    <SelectHeadless
      {...props}
      fieldClassNames={mergeSlots(
        hasLabel
          ? {
              ...fieldChromeClasses,
              label: /* @__PURE__ */ cn(
                "block select-none text-sm control-label",
                fieldFloatingLabelClasses,
                disabled && "text-disabled-foreground",
              ),
            }
          : fieldChromeClasses,
        fieldClassNames,
      )}
      disabled={disabled}
      label={label ?? undefined}
      className={/* @__PURE__ */ cn(disabled ? triggerDisabledClasses : triggerClasses, className)}
      classNames={mergeSlots(
        {
          ...defaultSlots,
          value: hasLabel ? floatValueClasses : valueClasses,
          field: /* @__PURE__ */ cn(
            fieldClassesByState(disabled),
            disabled ? undefined : "cursor-pointer",
          ),
          suffix: fieldTrailingClasses,
        },
        classNames,
      )}
    />
  );
}
