import { NativeSelect as NativeSelectHeadless } from "../components/native-select";
import type { NativeSelectProps } from "../components/native-select";
import { cn, mergeSlots } from "../utils/cn";
import {
  fieldClassesByState,
  fieldLabelClasses,
  fieldSuffixOverlayClasses,
  type FieldVariant,
} from "./field";

export type { NativeSelectProps } from "../components/native-select";

const selectElementClasses =
  "h-control w-full min-w-0 appearance-none border-0 bg-transparent ps-3 pe-[var(--height-field)] text-left " +
  "font-field text-sm leading-5 outline-none cursor-pointer";

const chevronClasses =
  "size-4 shrink-0 transition-transform duration-sm data-[open=true]:rotate-180 data-[open=true]:text-primary-independent";
const shellFieldClasses = (disabled: boolean | undefined, variant: FieldVariant) =>
  /* @__PURE__ */ cn(
    fieldClassesByState(disabled, "keyboard", variant),
    disabled ? undefined : "cursor-pointer",
  );

export function NativeSelect({
  className,
  classNames,
  label,
  disabled,
  variant = "default",
  ...props
}: NativeSelectProps & { variant?: FieldVariant }) {
  return (
    <NativeSelectHeadless
      {...props}
      disabled={disabled}
      label={label ?? undefined}
      className={/* @__PURE__ */ cn(
        selectElementClasses,
        disabled && "cursor-not-allowed",
        className,
      )}
      classNames={mergeSlots(
        {
          field: shellFieldClasses(disabled, variant),
          label: fieldLabelClasses(disabled, undefined, variant),
          suffix: fieldSuffixOverlayClasses,
          chevron: chevronClasses,
        },
        classNames,
      )}
    />
  );
}
