import {
  RadioCardGroup as RadioCardGroupHeadless,
} from "@/ui";
import type { RadioCardGroupProps } from "@/ui";
import { cn, mergeSlots } from "../utils/cn";
import { cardClasses } from "./card";
import { radioDisabledPartClasses, radioPartClasses } from "./radio";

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
  "group relative inline-flex size-4 shrink-0 items-center justify-center rounded-pill bg-accent shadow-unchecked " +
  "border-hair motion-frame " +
  "has-[:checked]:border-0 has-[:checked]:bg-primary-solid has-[:checked]:shadow-checked";

const contentClasses = "flex min-w-0 flex-col gap-1";
const titleClasses = "text-sm leading-5 font-field";
const descriptionClasses = "text-xs leading-4";

const cardPartClasses = {
  input: radioPartClasses.input,
  indicator: indicatorClasses,
  label: rootClasses,
  content: contentClasses,
  title: titleClasses,
  description: descriptionClasses,
};

const cardDisabledPartClasses = {
  input: radioDisabledPartClasses.input,
  indicator: radioDisabledPartClasses.indicator,
  label: rootDisabledClasses,
  content: contentClasses,
  title: titleClasses,
  description: descriptionClasses,
};

const groupClasses = {
  root: "flex flex-col gap-y-5",
  groupLabel: "block w-full ps-2 select-none text-sm control-label",
};

export function RadioCardGroup({
  className,
  classNames,
  common,
  options,
  disabled,
  ...props
}: RadioCardGroupProps) {
  return (
    <RadioCardGroupHeadless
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
