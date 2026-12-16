import { NumberField as NumberFieldHeadless } from "../components/number-field";
import type { NumberFieldProps } from "../components/number-field";
import { cn, mergeStateSlots } from "../utils/cn";
import {
  fieldAddonClasses,
  fieldChromeClasses,
  fieldClassesByState,
  fieldLabelClasses,
  fieldTrailingClasses,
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

const shellPlainLayout = /* @__PURE__ */ cn(
  fieldClassesByState(false),
  shellChromeClasses,
  shellPlainLayoutClasses,
);
const shellPlainDisabledLayout = /* @__PURE__ */ cn(
  fieldClassesByState(true),
  "bg-disabled text-disabled-fg shadow-frame select-none cursor-not-allowed",
  shellChromeClasses,
  shellPlainLayoutClasses,
);

export function numberFieldSkinProps({
  disabled,
  label,
}: {
  disabled?: boolean;
  label?: NumberFieldProps["label"];
}): {
  className: string;
  classNames: NonNullable<NumberFieldProps["classNames"]>;
  fieldClassNames: NonNullable<NumberFieldProps["fieldClassNames"]>;
} {
  const floating = Boolean(label);
  return {
    className: disabled ? shellPlainDisabledLayout : shellPlainLayout,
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
          ...fieldChromeClasses,
          label: fieldLabelClasses(disabled),
        }
      : fieldChromeClasses,
  };
}

export function NumberField({
  className,
  classNames,
  disabled,
  label,
  ...props
}: NumberFieldProps) {
  const skinProps = numberFieldSkinProps({ disabled, label });
  return (
    <NumberFieldHeadless
      {...props}
      label={label}
      disabled={disabled}
      fieldClassNames={skinProps.fieldClassNames}
      className={/* @__PURE__ */ cn(skinProps.className, className)}
      classNames={mergeStateSlots(skinProps.classNames, classNames)}
    />
  );
}
