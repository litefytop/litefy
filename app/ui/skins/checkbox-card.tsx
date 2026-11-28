import {
  CheckboxCard as CheckboxCardHeadless,
  CheckboxCardGroup as CheckboxCardGroupHeadless,
} from "@/ui";
import type { CheckboxCardGroupProps, CheckboxCardProps } from "@/ui";
import { cn, mergeSlots } from "../utils/cn";
import { cardClasses } from "./card";
import {
  checkboxDisabledPartClasses,
  checkboxPartClasses,
} from "./checkbox";

const rootLayoutClasses =
  "flex w-full min-w-0 max-w-[24rem] items-start gap-x-4 p-4 text-left select-none";

const rootClasses = cn(
  cardClasses,
  rootLayoutClasses,
  "cursor-pointer motion-frame",
  "hover:lift active:crush",
  "has-[:focus-visible]:focus-ring",
  "has-[:checked]:shadow-checked",
);

const rootDisabledClasses = cn(
  cardClasses,
  rootLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-fg",
);

const indicatorClasses =
  "relative inline-flex size-4 shrink-0 items-center justify-center rounded-xs border-hair bg-accent shadow-unchecked " +
  "text-foreground motion-frame " +
  "data-selected:border-0 data-selected:bg-primary-solid data-selected:text-primary-fg data-selected:shadow-checked";

const contentClasses = "flex min-w-0 flex-col gap-1";
const titleClasses = "text-sm leading-5 font-field";
const descriptionClasses = "text-xs leading-4";

const cardPartClasses = {
  input: checkboxPartClasses.input,
  indicator: indicatorClasses,
  icon: checkboxPartClasses.icon,
  label: rootClasses,
  content: contentClasses,
  title: titleClasses,
  description: descriptionClasses,
};

const cardDisabledPartClasses = {
  input: checkboxDisabledPartClasses.input,
  indicator: checkboxDisabledPartClasses.indicator,
  icon: checkboxPartClasses.icon,
  label: rootDisabledClasses,
  content: contentClasses,
  title: titleClasses,
  description: descriptionClasses,
};

const groupClasses = {
  root: "flex flex-col gap-y-5",
  groupLabel: "block w-full ps-2 select-none text-sm control-label",
};

export function CheckboxCard({
  classNames,
  styles,
  disabled,
  ...props
}: CheckboxCardProps) {
  return (
    <CheckboxCardHeadless
      {...props}
      disabled={disabled}
      styles={styles}
      classNames={mergeSlots(
        disabled ? cardDisabledPartClasses : cardPartClasses,
        classNames,
      )}
    />
  );
}

export function CheckboxCardGroup({
  className,
  classNames,
  common,
  options,
  disabled,
  ...props
}: CheckboxCardGroupProps) {
  return (
    <CheckboxCardGroupHeadless
      {...props}
      disabled={disabled}
      classNames={mergeSlots(
        { ...groupClasses, root: cn(groupClasses.root, className) },
        classNames,
      )}
      options={options.map((option) => ({
        ...option,
        classNames: mergeSlots(
          disabled || option.disabled ? cardDisabledPartClasses : cardPartClasses,
          {
            ...common?.classNames,
            ...option.classNames,
          },
        ),
      }))}
      common={{
        ...common,
        classNames: mergeSlots(cardPartClasses, common?.classNames),
      }}
    />
  );
}
