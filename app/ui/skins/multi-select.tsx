import { MultiSelect as MultiSelectHeadless } from "../components/multi-select";
import type { MultiSelectProps } from "../components/multi-select";
import { cn, mergeSlots, mergeStateSlots, type SlotState } from "../utils/cn";
import { fieldChromeClassesFrom, fieldLabelClasses, type FieldVariant } from "./field";
import { fieldClassesByState } from "./field";
import { listBoxOptionActiveClasses } from "./listbox";

const triggerClasses =
  "flex min-h-field w-full min-w-0 flex-wrap items-center gap-1 border-0 bg-transparent px-2 text-left outline-none";
const triggerDisabledClasses = /* @__PURE__ */ cn(triggerClasses, "cursor-not-allowed");

const listClasses = "max-h-96 overflow-y-auto outline-none";
const groupClasses = "px-3 py-snug text-sm leading-5 font-label tracking-label case-label text-foreground";

const optionLayoutClasses =
  "flex select-none items-center gap-x-2 px-3 py-snug text-sm leading-5 font-field data-[grouped]:ps-4";
const optionClasses = /* @__PURE__ */ cn(
  optionLayoutClasses,
  "cursor-pointer text-foreground",
  listBoxOptionActiveClasses,
  "data-[selected]:font-strong",
);
const optionDisabledClasses = /* @__PURE__ */ cn(
  optionLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-fg",
);
const optionClassesByState = ({ disabled }: SlotState) =>
  disabled ? optionDisabledClasses : optionClasses;

const checkClasses = "size-4 shrink-0 text-primary-independent";
const checkDisabledClasses = "size-4 shrink-0 text-disabled-fg";

const floatValueClasses = /* @__PURE__ */ cn(
  "min-w-0 flex-1 truncate data-empty:opacity-0",
);

export function MultiSelect({
  className,
  classNames,
  disabled,
  label,
  fieldClassNames,
  variant = "default",
  ...props
}: MultiSelectProps & { variant?: FieldVariant }) {
  const hasLabel = label !== undefined;
  return (
    <MultiSelectHeadless
      {...props}
      disabled={disabled}
      label={label}
      fieldClassNames={mergeSlots(
        {
          ...fieldChromeClassesFrom(variant),
          label: fieldLabelClasses(disabled, undefined, variant),
        },
        fieldClassNames,
      )}
      className={/* @__PURE__ */ cn(disabled ? triggerDisabledClasses : triggerClasses, className)}
      classNames={mergeStateSlots(
        {
          content:
            "w-fit min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))] rounded-md border-frame border-border bg-popover text-popover-fg shadow-elevated p-[calc(var(--radius-md)/2)]",
          list: listClasses,
          group: groupClasses,
          option: optionClassesByState,
          check: ({ disabled: isDisabled }) => isDisabled ? checkDisabledClasses : checkClasses,
          triggerValue: hasLabel ? floatValueClasses : undefined,
          field: /* @__PURE__ */ cn(
            fieldClassesByState(disabled, "focus-within", variant),
            disabled ? undefined : "cursor-pointer",
          ),
        },
        classNames,
      )}
    />
  );
}
