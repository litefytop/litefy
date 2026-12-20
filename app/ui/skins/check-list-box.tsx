import { CheckboxGroup } from "../components/checkbox";
import type { CheckListBoxOptionConfig, CheckListBoxOptionGroup, CheckListBoxProps } from "../components/check-list-box";
import { cn, mergeSlots } from "../utils/cn";
import { listBoxClasses, listBoxViewportClasses, listBoxWidthClasses } from "./listbox";

const rowBase =
  "flex min-h-control items-center gap-x-4 px-3 py-snug border-b-hair border-border text-sm leading-5 font-field select-none last:border-b-0";

const rowClasses = /* @__PURE__ */ cn(
  rowBase,
  "flex-row-reverse justify-between cursor-pointer text-foreground hover:bg-accent hover:text-accent-fg motion-frame",
);

const rowDisabledClasses = /* @__PURE__ */ cn(
  rowBase,
  "flex-row-reverse justify-between cursor-not-allowed bg-disabled text-disabled-fg",
);

const inputClasses = "size-4 shrink-0 cursor-pointer accent-primary";
const inputDisabledClasses = "size-4 shrink-0 cursor-not-allowed accent-primary";
const indicatorClasses = "inline-flex shrink-0 items-center";
const iconClasses = "hidden";
const groupHeadingClasses = "px-3 py-snug border-b-hair border-border text-sm leading-5 font-label tracking-label case-label";
const groupLabelClasses = "block w-full ps-2 mb-1 select-none text-sm font-label tracking-label case-label";
const sectionClasses = "flex flex-col";

export function CheckListBox({
  bare = false,
  className,
  options,
  disabled,
  classNames,
  common,
  ...props
}: CheckListBoxProps & { bare?: boolean }) {
  const viewport = bare ? listBoxViewportClasses : listBoxClasses.viewport;
  const mapOption = (option: CheckListBoxOptionConfig): CheckListBoxOptionConfig => {
    const off = disabled || option.disabled;
    return {
      ...option,
      classNames: mergeSlots(
        {
          label: off ? rowDisabledClasses : rowClasses,
          input: off ? inputDisabledClasses : inputClasses,
          indicator: indicatorClasses,
          icon: iconClasses,
        },
        mergeSlots(common?.classNames ?? {}, option.classNames),
      ),
    };
  };
  const mappedOptions = options.map((entry) =>
    "group" in entry
      ? { ...(entry as CheckListBoxOptionGroup), options: entry.options.map(mapOption) }
      : mapOption(entry),
  );
  return (
    <CheckboxGroup
      {...props}
      disabled={disabled}
      common={common}
      options={mappedOptions}
      className={cn(viewport, listBoxWidthClasses.sm, className)}
      classNames={mergeSlots(
        { groupLabel: groupLabelClasses, section: sectionClasses, label: groupHeadingClasses },
        classNames,
      )}
    />
  );
}

export type { CheckListBoxOptionConfig, CheckListBoxOptionGroup, CheckListBoxProps };