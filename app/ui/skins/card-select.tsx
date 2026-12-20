import { CardSelect as CardSelectHeadless, CardSelectGroup as CardSelectGroupHeadless } from "../components/card-select";
import type { CardSelectClassNames, CardSelectGroupProps, CardSelectMultipleGroupProps, CardSelectProps, CardSelectSingleGroupProps } from "../components/card-select";
import { cn, mergeSlots } from "../utils/cn";

const rootLayoutClasses =
  "flex w-full min-w-0 max-w-[24rem] items-center gap-x-4 p-4 text-left select-none";

const cardClasses = "card bg-card text-card-fg";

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
  "cursor-not-allowed bg-disabled text-disabled-fg",
);

const inputClasses = "size-4 shrink-0 cursor-pointer accent-primary";
const inputDisabledClasses = "size-4 shrink-0 cursor-not-allowed accent-primary";
const indicatorClasses = "inline-flex shrink-0 items-center";
const indicatorHiddenClasses = "sr-only";
const iconClasses = "hidden";

const contentClasses = "flex min-w-0 flex-col gap-1";
const titleClasses = "text-sm leading-5 font-field";
const descriptionClasses = "text-xs leading-4";

function cardPartClasses(
  options: { disabled?: boolean; indicator?: boolean } = {},
): CardSelectClassNames {
  const { disabled, indicator = true } = options;
  return {
    input: disabled ? inputDisabledClasses : inputClasses,
    indicator: indicator ? indicatorClasses : indicatorHiddenClasses,
    icon: iconClasses,
    label: disabled ? rootDisabledClasses : rootClasses,
    content: contentClasses,
    title: titleClasses,
    description: descriptionClasses,
  };
}

const groupClasses = {
  root: "flex flex-col gap-y-5",
  groupLabel: "block w-full ps-2 select-none text-sm font-label tracking-label case-label",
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
        cardPartClasses({ disabled, indicator }),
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
  const mappedOptions = options.map((option) => ({
    ...option,
    classNames: mergeSlots(
      cardPartClasses({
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
      cardPartClasses({ disabled, indicator }),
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

export type { CardSelectClassNames, CardSelectGroupProps, CardSelectMultipleGroupProps, CardSelectProps, CardSelectSingleGroupProps };