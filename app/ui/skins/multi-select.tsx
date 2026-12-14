import { MultiSelect as MultiSelectHeadless } from "../components/multi-select";
import type { MultiSelectProps } from "../components/multi-select";
import { cn, mergeSlots, mergeStateSlots, type SlotState } from "../utils/cn";
import { fieldChromeClasses, fieldFloatingLabelClasses } from "./field";
import {
  fieldClassesByState,
} from "./field";
import { listBoxOptionActiveClasses } from "./listbox";

/* 键帽配色与提示行本皮肤自答（提示串归消费方，用户定 2026-12-14） */
const hintFooterClasses = /* @__PURE__ */ cn(
  "flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-1",
  "pointer-coarse:hidden max-sm:hidden",
);
const hintRowClasses = "flex items-center gap-x-2 text-xs text-foreground";
const hintKeyClasses = "kbd bg-muted text-muted-foreground";

const triggerClasses =
  "flex min-h-field w-full min-w-0 flex-wrap items-center gap-1 border-0 bg-transparent px-2 text-left outline-none";
const triggerDisabledClasses = /* @__PURE__ */ cn(triggerClasses, "cursor-not-allowed");

const listClasses = "max-h-96 overflow-y-auto outline-none";
const groupClasses = "px-3 py-snug text-sm leading-5 control-label text-foreground";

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
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);
const optionClassesByState = ({ disabled }: SlotState) =>
  disabled ? optionDisabledClasses : optionClasses;

const checkClasses = "size-4 shrink-0 text-primary";
const checkDisabledClasses = "size-4 shrink-0 text-disabled-foreground";

const floatValueClasses = /* @__PURE__ */ cn(
  "min-w-0 flex-1 truncate data-empty:opacity-0",
);

export function MultiSelect({
  className,
  classNames,
  disabled,
  label,
  fieldClassNames,
  ...props
}: MultiSelectProps) {
  const hasLabel = label !== undefined;
  return (
    <MultiSelectHeadless
      {...props}
      disabled={disabled}
      label={label}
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
      className={/* @__PURE__ */ cn(disabled ? triggerDisabledClasses : triggerClasses, className)}
      classNames={mergeStateSlots(
        {
          content:
            "w-fit min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))] rounded-md border-frame border-border bg-popover text-popover-foreground shadow-elevated p-[calc(var(--radius-md)/2)]",
          list: listClasses,
          group: groupClasses,
          option: optionClassesByState,
          check: ({ disabled: isDisabled }) => isDisabled ? checkDisabledClasses : checkClasses,
          triggerValue: hasLabel ? floatValueClasses : undefined,
          field: /* @__PURE__ */ cn(
            fieldClassesByState(disabled),
            disabled ? undefined : "cursor-pointer",
          ),
          footer: hintFooterClasses,
          hint: hintRowClasses,
          hintKey: hintKeyClasses,
        },
        classNames,
      )}
    />
  );
}
