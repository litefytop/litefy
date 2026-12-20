import { NumberField as NumberFieldHeadless } from "../components/number-field";
import type { NumberFieldProps } from "../components/number-field";
import { cn, mergeSlots, mergeStateSlots } from "../utils/cn";
import {
  fieldAddonClasses,
  fieldChromeClassesFrom,
  fieldClassesByState,
  fieldLabelClasses,
  fieldTrailingClasses,
  type FieldVariant,
} from "./field";


export type { NumberFieldProps } from "../components/number-field";

const plainValueFaceClasses = /* @__PURE__ */ cn(
  "min-w-0 flex-1 border-0 px-3",
  "text-sm leading-5 font-field outline-none",
);
const plainValueClasses = /* @__PURE__ */ cn(
  plainValueFaceClasses,
  "placeholder:text-inherit selection:bg-primary selection:text-primary-fg aria-invalid:text-destructive-independent focus:text-inherit dark:focus:text-inherit",
);
const plainValueDisabledClasses = /* @__PURE__ */ cn(plainValueFaceClasses, "pointer-events-none");

const plainTextClasses = "text-sm leading-5 font-field";
const plainLeadingClasses = /* @__PURE__ */ cn(fieldAddonClasses, plainTextClasses);
const plainTrailingClasses = /* @__PURE__ */ cn(fieldTrailingClasses, plainTextClasses);

const hintKeyClasses = "kbd bg-muted text-muted-fg";
const hintTooltipClasses = /* @__PURE__ */ cn(
  "pointer-events-none m-0 border-0 bg-transparent p-0",
  "items-center gap-x-2 text-xs text-foreground",
  "hidden pointer-fine:min-sm:[&:popover-open]:flex",
);

const shellChromeClasses =
  "relative min-h-[calc(var(--height-field)+2px)] items-stretch motion-frame";
const shellPlainLayoutClasses = "flex w-full min-w-0 max-w-[20rem] [&>*]:m-0";

export function numberFieldSkinProps({
  disabled,
  label,
  variant = "default",
}: {
  disabled?: boolean;
  label?: NumberFieldProps["label"];
  variant?: FieldVariant;
}): {
  className: string;
  classNames: NonNullable<NumberFieldProps["classNames"]>;
  fieldClassNames: NonNullable<NumberFieldProps["fieldClassNames"]>;
} {
  const floating = Boolean(label);
  const shell = disabled
    ? /* @__PURE__ */ cn(
        fieldClassesByState(true, "focus-within", variant),
        "text-disabled-fg shadow-frame select-none cursor-not-allowed",
        shellChromeClasses,
        shellPlainLayoutClasses,
      )
    : /* @__PURE__ */ cn(
        fieldClassesByState(false, "focus-within", variant),
        shellChromeClasses,
        shellPlainLayoutClasses,
      );
  const chrome = fieldChromeClassesFrom(variant);
  return {
    className: shell,
    classNames: {
      root: ({ disabled: isDisabled }) =>
        isDisabled ? plainValueDisabledClasses : plainValueClasses,
      leading: plainLeadingClasses,
      trailing: plainTrailingClasses,
      hint: hintTooltipClasses,
      hintKey: hintKeyClasses,
    },
    fieldClassNames: floating
      ? {
          ...chrome,
          label: fieldLabelClasses(disabled, undefined, variant),
        }
      : chrome,
  };
}

export function NumberField({
  className,
  classNames,
  disabled,
  label,
  fieldClassNames,
  variant = "default",
  ...props
}: NumberFieldProps & { variant?: FieldVariant }) {
  const skinProps = numberFieldSkinProps({ disabled, label, variant });
  return (
    <NumberFieldHeadless
      {...props}
      label={label}
      disabled={disabled}
      fieldClassNames={mergeSlots(skinProps.fieldClassNames, fieldClassNames)}
      className={/* @__PURE__ */ cn(skinProps.className, className)}
      classNames={mergeStateSlots(skinProps.classNames, classNames)}
    />
  );
}
