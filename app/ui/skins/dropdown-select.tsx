import { Select as SelectHeadless } from "../components/select";
import type { SelectProps } from "../components/select";
import { buttonVariants } from "./button";
import { cn, mergeSlots } from "../utils/cn";
import { selectClasses } from "./select";

const fieldClasses = "inline-flex min-w-0 items-center";
const valueClasses = "min-w-0 truncate";
const triggerLayoutClasses = "min-w-0 flex-1 justify-start ps-2 pe-2";
const triggerClasses = /* @__PURE__ */ cn(buttonVariants.text, triggerLayoutClasses, "hover:no-underline");
const triggerDisabledClasses = /* @__PURE__ */ cn(buttonVariants.disabledText, triggerLayoutClasses);
const panelClasses = /* @__PURE__ */ cn(selectClasses.panel, "w-auto min-w-40");

export type DropdownSelectProps = Omit<
  SelectProps,
  "label" | "description" | "validate" | "validateTrigger" | "fieldClassNames" | "chevronNode" | "matchTriggerWidth"
>;

export function DropdownSelect({ className, classNames, disabled, align = "end", ...props }: DropdownSelectProps) {
  const face = disabled ? triggerDisabledClasses : triggerClasses;
  return (
    <SelectHeadless
      {...props}
      disabled={disabled}
      align={align}
      matchTriggerWidth={false}
      chevronNode={false}
      className={face}
      classNames={mergeSlots(
        {
          field: /* @__PURE__ */ cn(fieldClasses, className),
          value: valueClasses,
          panel: panelClasses,
          list: selectClasses.list,
          label: selectClasses.label,
          option: selectClasses.option,
          empty: selectClasses.empty,
          footer: selectClasses.footer,
          hint: selectClasses.hint,
          hintKey: selectClasses.hintKey,
        },
        classNames,
      )}
    />
  );
}
