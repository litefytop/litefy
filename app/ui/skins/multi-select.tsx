import { MultiSelect as MultiSelectHeadless } from "../components/multi-select";
import type { MultiSelectProps } from "../components/multi-select";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";
import {
  fieldFrameClasses,
  fieldGroupBaseClasses,
  fieldGroupDisabledClasses,
  fieldGroupFaceClasses,
} from "./input";
import { fieldChromeClasses } from "./form";
import { listBoxOptionHoverClasses } from "./listbox";


const triggerLayoutClasses = "min-h-field flex-wrap gap-1 px-2";

const triggerClasses = /* @__PURE__ */ cn(
  fieldGroupBaseClasses,
  fieldGroupFaceClasses,
  fieldFrameClasses,
  triggerLayoutClasses,
  "cursor-pointer",
);

const triggerDisabledClasses = /* @__PURE__ */ cn(
  fieldGroupDisabledClasses,
  fieldFrameClasses,
  triggerLayoutClasses,
);

const triggerClassesByState = (disabled: boolean | undefined) =>
  disabled ? triggerDisabledClasses : triggerClasses;

const listClasses = "max-h-96 overflow-y-auto outline-none";

const groupClasses =
  "px-3 py-snug text-sm leading-5 control-label text-foreground";

const optionLayoutClasses =
  "flex select-none items-center gap-x-2 px-3 py-snug text-sm leading-5 font-field data-[grouped]:ps-4";

const optionClasses = /* @__PURE__ */ cn(
  optionLayoutClasses,
  "cursor-pointer text-foreground",
  listBoxOptionHoverClasses,
  "data-[selected]:font-strong",
);

const optionDisabledClasses = /* @__PURE__ */ cn(
  optionLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);

const optionClassesByState = ({ disabled }: SlotState) =>
  disabled ? optionDisabledClasses : optionClasses;

const checkClasses = "size-4 shrink-0 text-primary";
const checkDisabledClasses = "size-4 shrink-0 text-disabled-foreground";

/* 浮动标签态：label 沉在值位当占位，展开 / 有值时上浮缩小；空档时值文案隐藏让位。 */
const floatTriggerLabelClasses =
  "absolute start-3 top-1 z-10 origin-left max-w-[calc(100%-3rem)] truncate text-sm leading-5 text-muted-foreground " +
  "translate-y-2 transition-[translate,scale] duration-sm ease-frame " +
  "data-[float=up]:translate-y-0 data-[float=up]:scale-75";
const floatTriggerLabelDisabledClasses = /* @__PURE__ */ cn(
  floatTriggerLabelClasses,
  "text-disabled-foreground",
);
const floatTriggerValueClasses = "min-w-0 translate-y-1.5 truncate data-empty:opacity-0";

export function MultiSelect({
  className,
  classNames,
  disabled,
  label,
  ...props
}: MultiSelectProps) {
  const hasLabel = label !== undefined;
  return (
    <MultiSelectHeadless
      {...props}
      disabled={disabled}
      fieldClassNames={fieldChromeClasses}
      className={/* @__PURE__ */ cn(triggerClassesByState(disabled), className)}
      classNames={mergeStateSlots(
        {
          content:
            "w-fit min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))] rounded-md border-frame border-border bg-popover text-popover-foreground shadow-elevated p-[var(--radius-md)]",
          list: listClasses,
          group: groupClasses,
          option: optionClassesByState,
          check: ({ disabled: isDisabled }) => isDisabled ? checkDisabledClasses : checkClasses,
          ...(hasLabel
            ? {
                triggerLabel: disabled ? floatTriggerLabelDisabledClasses : floatTriggerLabelClasses,
                triggerValue: floatTriggerValueClasses,
              }
            : {}),
        },
        classNames,
      )}
    />
  );
}
