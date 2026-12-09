import { NumberField as NumberFieldHeadless } from "../components/number-field";
import type { NumberFieldProps } from "../components/number-field";
import { cn, mergeStateSlots } from "../utils/cn";
import { fieldChromeClasses, fieldFloatingLabelClasses } from "./field";
import {
  fieldAddonClasses,
  fieldClassesByState,
  fieldTrailingClasses,
} from "./field";


export type { NumberFieldProps } from "@/ui";

const valueFaceClasses = "text-sm leading-5 font-field outline-none peer";
const valueStateClasses =
  "placeholder:text-inherit selection:bg-primary selection:text-primary-foreground aria-invalid:text-destructive-independent focus:text-inherit dark:focus:text-inherit";

const stepperValueClasses = /* @__PURE__ */ cn(
  "w-control border-0 text-center rounded-none tabular-nums",
  valueFaceClasses,
  valueStateClasses,
);
const stepperValueDisabledClasses = /* @__PURE__ */ cn(
  "w-control border-0 text-center rounded-none tabular-nums",
  valueFaceClasses,
  "pointer-events-none placeholder:text-inherit",
);
const plainValueFaceClasses = /* @__PURE__ */ cn(
  "min-w-0 flex-1 border-0 px-3",
  valueFaceClasses,
);
const plainValueClasses = /* @__PURE__ */ cn(plainValueFaceClasses, valueStateClasses);
const plainValueDisabledClasses = /* @__PURE__ */ cn(plainValueFaceClasses, "pointer-events-none");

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

const plainTextClasses = "text-sm leading-5 font-field";
const plainLeadingClasses = /* @__PURE__ */ cn(fieldAddonClasses, plainTextClasses);
const plainTrailingClasses = /* @__PURE__ */ cn(fieldTrailingClasses, plainTextClasses);

const hintShellClasses =
  "pointer-events-none absolute -top-7 right-0 z-10 hidden pointer-fine:min-sm:flex items-center gap-x-1 opacity-0 peer-focus-visible:opacity-100";

const shellChromeClasses =
  "relative min-h-[calc(var(--height-field)+2px)] items-stretch motion-frame";
const shellDisabledFaceClasses =
  "bg-disabled text-disabled-foreground shadow-frame select-none cursor-not-allowed";
const shellStepperLayoutClasses = "inline-flex w-fit max-w-full [&>*]:m-0 rounded-md border-frame";
const shellPlainLayoutClasses = "flex w-full min-w-0 max-w-[20rem] [&>*]:m-0";

const shellStepperClasses = /* @__PURE__ */ cn(shellChromeClasses, shellStepperLayoutClasses);
const shellStepperDisabledClasses = /* @__PURE__ */ cn(
  fieldClassesByState(true),
  shellDisabledFaceClasses,
  shellStepperLayoutClasses,
);
const shellPlainLayout = /* @__PURE__ */ cn(
  fieldClassesByState(false),
  shellChromeClasses,
  shellPlainLayoutClasses,
);
const shellPlainDisabledLayout = /* @__PURE__ */ cn(
  fieldClassesByState(true),
  shellDisabledFaceClasses,
  shellChromeClasses,
  shellPlainLayoutClasses,
);

export function numberFieldSkinProps({
  disabled,
  cell = false,
  label,
}: {
  disabled?: boolean;
  cell?: boolean;
  label?: NumberFieldProps["label"];
}): {
  className: string;
  classNames: NonNullable<NumberFieldProps["classNames"]>;
  fieldClassNames: NonNullable<NumberFieldProps["fieldClassNames"]>;
} {
  const floating = Boolean(label) && !cell;
  return {
    className: disabled
      ? cell
        ? shellStepperDisabledClasses
        : shellPlainDisabledLayout
      : cell
        ? shellStepperClasses
        : shellPlainLayout,
    classNames: {
      root: ({ disabled: isDisabled }) =>
        isDisabled
          ? cell
            ? stepperValueDisabledClasses
            : plainValueDisabledClasses
          : cell
            ? stepperValueClasses
            : plainValueClasses,
      stepper: ({ disabled: isDisabled }) => (isDisabled ? stepperDisabledClasses : stepperClasses),
      stepperIcon: stepperIconClasses,
      leading: plainLeadingClasses,
      trailing: plainTrailingClasses,
      hint: hintShellClasses,
      hintKey: "kbd bg-muted text-muted-foreground",
    },
    fieldClassNames: floating
      ? {
          ...fieldChromeClasses,
          label: /* @__PURE__ */ cn(
            fieldChromeClasses.label,
            fieldFloatingLabelClasses,
            disabled && "text-disabled-foreground",
          ),
        }
      : fieldChromeClasses,
  };
}

export function NumberField({
  className,
  classNames,
  disabled,
  variant,
  label,
  ...props
}: NumberFieldProps) {
  const cell = variant === "inline";
  const skinProps = numberFieldSkinProps({ disabled, cell, label });
  return (
    <NumberFieldHeadless
      {...props}
      label={label}
      disabled={disabled}
      variant={variant}
      fieldClassNames={skinProps.fieldClassNames}
      className={/* @__PURE__ */ cn(skinProps.className, className)}
      classNames={mergeStateSlots(skinProps.classNames, classNames)}
    />
  );
}
