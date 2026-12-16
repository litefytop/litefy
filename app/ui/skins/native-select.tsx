import { NativeSelect as NativeSelectHeadless } from "../components/native-select";
import type { NativeSelectProps } from "../components/native-select";
import { cn, mergeSlots } from "../utils/cn";
import {
  fieldClassesByState,
  fieldLabelClasses,
  fieldSuffixOverlayClasses,
} from "./field";

export type { NativeSelectProps } from "../components/native-select";

const hintKeyClasses = "kbd bg-muted text-muted-fg";
const hintTooltipClasses = /* @__PURE__ */ cn(
  "pointer-events-none m-0 border-0 bg-transparent p-0",
  "items-center gap-x-2 text-xs text-foreground",
  "hidden pointer-fine:min-sm:[&:popover-open]:flex",
);

const selectElementClasses =
  "h-control w-full min-w-0 appearance-none border-0 bg-transparent ps-3 pe-[var(--height-field)] text-left " +
  "font-field text-sm leading-5 outline-none cursor-pointer";

const chevronClasses =
  "size-4 shrink-0 transition-transform duration-sm data-[open=true]:rotate-180 data-[open=true]:text-primary-independent";
const shellFieldClasses = (disabled: boolean | undefined) =>
  /* @__PURE__ */ cn(
    fieldClassesByState(disabled, "keyboard"),
    disabled ? undefined : "cursor-pointer",
  );

export function NativeSelect({ className, classNames, label, disabled, ...props }: NativeSelectProps) {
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
          field: shellFieldClasses(disabled),
          label: fieldLabelClasses(disabled),
          suffix: fieldSuffixOverlayClasses,
          chevron: chevronClasses,
          hint: hintTooltipClasses,
          hintKey: hintKeyClasses,
        },
        classNames,
      )}
    />
  );
}
