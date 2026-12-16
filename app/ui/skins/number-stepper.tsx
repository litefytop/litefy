import { NumberStepper as NumberStepperHeadless } from "../components/number-stepper";
import type { NumberStepperProps } from "../components/number-stepper";
import { cn, mergeStateSlots } from "../utils/cn";
import { fieldClassesByState } from "./field";

export type { NumberStepperProps } from "../components/number-stepper";

const valueFaceClasses = "text-sm leading-5 font-field outline-none";

const stepperValueClasses = /* @__PURE__ */ cn(
  "w-control border-0 text-center rounded-none tabular-nums",
  valueFaceClasses,
  "placeholder:text-inherit selection:bg-primary selection:text-primary-fg aria-invalid:text-destructive-independent focus:text-inherit dark:focus:text-inherit",
);
const stepperValueDisabledClasses = /* @__PURE__ */ cn(
  "w-control border-0 text-center rounded-none tabular-nums",
  valueFaceClasses,
  "pointer-events-none placeholder:text-inherit",
);

const stepperLayoutClasses = /* @__PURE__ */ cn(
  "inline-flex w-control self-stretch shrink-0 items-center justify-center border-control",
  "first-of-type:rounded-s-(--radius-field-inner)",
  "last-of-type:rounded-e-(--radius-field-inner)",
);

const stepperClasses = /* @__PURE__ */ cn(
  stepperLayoutClasses,
  "cursor-pointer bg-transparent text-inherit hover:bg-accent hover:text-accent-fg active:crush focus:outline-none",
);

const stepperDisabledClasses = /* @__PURE__ */ cn(stepperLayoutClasses, "pointer-events-none");

const stepperIconClasses = "size-4";

const hintKeyClasses = "kbd bg-muted text-muted-fg";
const hintTooltipClasses = /* @__PURE__ */ cn(
  "pointer-events-none m-0 border-0 bg-transparent p-0",
  "items-center gap-x-2 text-xs text-foreground",
  "hidden pointer-fine:min-sm:[&:popover-open]:flex",
);

const shellStepperLayoutClasses = "inline-flex w-fit max-w-full [&>*]:m-0 rounded-md border-frame";

const shellStepperClasses = /* @__PURE__ */ cn(
  "relative min-h-[calc(var(--height-field)+2px)] items-stretch motion-frame",
  shellStepperLayoutClasses,
);
const shellStepperDisabledClasses = /* @__PURE__ */ cn(
  fieldClassesByState(true),
  "bg-disabled text-disabled-fg shadow-frame select-none cursor-not-allowed",
  "relative min-h-[calc(var(--height-field)+2px)] items-stretch motion-frame",
  shellStepperLayoutClasses,
);

export function stepperSkinProps({
  disabled,
}: {
  disabled?: boolean;
}): {
  className: string;
  classNames: NonNullable<NumberStepperProps["classNames"]>;
} {
  return {
    className: disabled ? shellStepperDisabledClasses : shellStepperClasses,
    classNames: {
      root: ({ disabled: isDisabled }) =>
        isDisabled ? stepperValueDisabledClasses : stepperValueClasses,
      stepper: ({ disabled: isDisabled }) => (isDisabled ? stepperDisabledClasses : stepperClasses),
      stepperIcon: stepperIconClasses,
      hint: hintTooltipClasses,
      hintKey: hintKeyClasses,
    },
  };
}

export function NumberStepper({
  className,
  classNames,
  disabled,
  ...props
}: NumberStepperProps) {
  const skinProps = stepperSkinProps({ disabled });
  return (
    <NumberStepperHeadless
      {...props}
      disabled={disabled}
      className={/* @__PURE__ */ cn(skinProps.className, className)}
      classNames={mergeStateSlots(skinProps.classNames, classNames)}
    />
  );
}
