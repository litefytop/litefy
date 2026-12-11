import { CardSelect as CardSelectHeadless, CardSelectGroup as CardSelectGroupHeadless } from "../components/card-select";
import type { CardSelectClassNames, CardSelectGroupProps, CardSelectMultipleGroupProps, CardSelectProps, CardSelectSingleGroupProps } from "../components/card-select";
import { cn, mergeSlots } from "../utils/cn";
import { radioDisabledPartClasses, radioPartClasses } from "./radio";
import {
  checkboxDisabledPartClasses,
  checkboxPartClasses,
} from "./checkbox";

const rootLayoutClasses =
  "flex w-full min-w-0 max-w-[24rem] items-start gap-x-4 p-4 text-left select-none";

/* 卡面 = card 类（结构框）+ 配色两件，见 ui/schemes/card.md */
const cardClasses = "card bg-card text-card-foreground";

const rootClasses = /* @__PURE__ */ cn(
  cardClasses,
  rootLayoutClasses,
  "cursor-pointer motion-frame",
  "hover:lift active:crush",
  "has-[:focus-visible]:focus-ring-halo",
  "has-[:checked]:shadow-checked",
);

const rootDisabledClasses = /* @__PURE__ */ cn(
  cardClasses,
  rootLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);

// 卡片版 indicator：与 radio/checkbox 现用 indicator 同源，
// 但不含 focus-ring（焦点环由卡片根的 has-[:focus-visible]:focus-ring 统一绘制）。
const radioIndicatorClasses =
  "group relative inline-flex size-4 shrink-0 items-center justify-center rounded-pill bg-background shadow-unchecked " +
  "border-hair motion-frame " +
  "has-[:checked]:border-0 has-[:checked]:bg-primary has-[:checked]:shadow-checked";

const checkboxIndicatorClasses =
  "relative inline-flex size-4 shrink-0 items-center justify-center rounded-xs border-hair bg-background shadow-unchecked " +
  "text-foreground motion-frame " +
  "data-selected:border-0 data-selected:bg-primary data-selected:text-primary-foreground data-selected:shadow-checked";

const indicatorHiddenClasses = "sr-only";

const contentClasses = "flex min-w-0 flex-col gap-1";
const titleClasses = "text-sm leading-5 font-field";
const descriptionClasses = "text-xs leading-4";

function cardPartClasses(
  semantics: "radio" | "checkbox",
  options: { disabled?: boolean; indicator?: boolean } = {},
): CardSelectClassNames {
  const { disabled, indicator = true } = options;
  const source = disabled
    ? semantics === "radio"
      ? radioDisabledPartClasses
      : checkboxDisabledPartClasses
    : semantics === "radio"
      ? radioPartClasses
      : checkboxPartClasses;
  const enabledIndicator =
    semantics === "radio" ? radioIndicatorClasses : checkboxIndicatorClasses;
  const indicatorClasses = !indicator
    ? indicatorHiddenClasses
    : disabled
      ? source.indicator
      : enabledIndicator;
  return {
    input: source.input,
    indicator: indicatorClasses,
    icon: checkboxPartClasses.icon,
    label: disabled ? rootDisabledClasses : rootClasses,
    content: contentClasses,
    title: titleClasses,
    description: descriptionClasses,
  };
}

const groupClasses = {
  root: "flex flex-col gap-y-5",
  groupLabel: "block w-full ps-2 select-none text-sm control-label",
};

export interface CardSelectSkinProps extends CardSelectProps {
  indicator?: boolean;
}
export function CardSelect({
  indicator = true,
  classNames,
  styles,
  disabled,
  ...props
}: CardSelectSkinProps) {
  return (
    <CardSelectHeadless
      {...props}
      disabled={disabled}
      styles={styles}
      classNames={mergeSlots(
        cardPartClasses("checkbox", { disabled, indicator }),
        classNames,
      )}
    />
  );
}

export type CardSelectGroupSkinProps = CardSelectGroupProps & {
  indicator?: boolean;
};
export function CardSelectGroup({
  indicator = true,
  className,
  classNames,
  common,
  options,
  disabled,
  ...props
}: CardSelectGroupSkinProps) {
  const semantics = props.mode === "multiple" ? "checkbox" : "radio";
  const mappedOptions = options.map((option) => ({
    ...option,
    classNames: mergeSlots(
      cardPartClasses(semantics, {
        disabled: disabled || option.disabled,
        indicator,
      }),
      {
        ...common?.classNames,
        ...option.classNames,
      },
    ),
  }));
  const groupClassNames = mergeSlots(
    { ...groupClasses, root: /* @__PURE__ */ cn(groupClasses.root, className) },
    classNames,
  );
  const groupCommon = {
    ...common,
    classNames: mergeSlots(
      cardPartClasses(semantics, { disabled, indicator }),
      common?.classNames,
    ),
  };
  if (props.mode === "multiple") {
    const multipleProps = props as CardSelectMultipleGroupProps;
    return (
      <CardSelectGroupHeadless
        {...multipleProps}
        disabled={disabled}
        classNames={groupClassNames}
        options={mappedOptions}
        common={groupCommon}
      />
    );
  }
  const singleProps = props as CardSelectSingleGroupProps;
  return (
    <CardSelectGroupHeadless
      {...singleProps}
      disabled={disabled}
      classNames={groupClassNames}
      options={mappedOptions}
      common={groupCommon}
    />
  );
}
