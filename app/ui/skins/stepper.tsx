import { NumberStepper as NumberStepperHeadless } from "../components/number-stepper";
import type { NumberStepperProps } from "../components/number-stepper";
import { cn, mergeStateSlots } from "../utils/cn";
import { fieldClassesByState } from "./field";

export type { NumberStepperProps } from "../components/number-stepper";

const valueFaceClasses = "text-sm leading-5 font-field outline-none";

const stepperValueClasses = /* @__PURE__ */ cn(
  "w-control border-0 text-center rounded-none tabular-nums",
  valueFaceClasses,
  "placeholder:text-inherit selection:bg-primary selection:text-primary-foreground aria-invalid:text-destructive-independent focus:text-inherit dark:focus:text-inherit",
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
  "cursor-pointer bg-transparent text-inherit hover:bg-accent hover:text-accent-foreground active:crush focus:outline-none",
);

const stepperDisabledClasses = /* @__PURE__ */ cn(stepperLayoutClasses, "pointer-events-none");

const stepperIconClasses = "size-4";

const shellStepperLayoutClasses = "inline-flex w-fit max-w-full [&>*]:m-0 rounded-md border-frame";

const shellStepperClasses = /* @__PURE__ */ cn(
  "relative min-h-[calc(var(--height-field)+2px)] items-stretch motion-frame",
  shellStepperLayoutClasses,
);
const shellStepperDisabledClasses = /* @__PURE__ */ cn(
  fieldClassesByState(true),
  "bg-disabled text-disabled-foreground shadow-frame select-none cursor-not-allowed",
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
