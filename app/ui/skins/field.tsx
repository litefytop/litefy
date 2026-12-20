import { Field as FieldHeadless } from "../components/field";
import type { FieldProps } from "../components/field";
import { cn, mergeSlots } from "../utils/cn";

export type FieldVariant = "default" | "flat";

const flatFrameClasses = "rounded-none border-0 bg-transparent";

export const fieldBaseClasses =
  "relative flex min-h-control w-full min-w-0 max-w-[20rem] items-center motion-frame";

export const fieldFrameBaseClasses = /* @__PURE__ */ cn(
  fieldBaseClasses,
  "rounded-md border-frame border-border borderless:border-0 bg-background text-foreground shadow-none",
);

export const fieldClasses = /* @__PURE__ */ cn(
  fieldFrameBaseClasses,
  "focus-within:focus-ring field-invalid group cursor-text",
);

export const fieldKeyboardClasses = /* @__PURE__ */ cn(
  fieldFrameBaseClasses,
  "has-[:focus-visible]:focus-ring group cursor-text",
  "data-[invalid=true]:border-destructive-independent data-[invalid=true]:has-[:focus-visible]:focus-ring-destructive",
);

export const fieldDisabledClasses = /* @__PURE__ */ cn(
  fieldBaseClasses,
  "rounded-md border-frame border-border borderless:border-0 bg-disabled shadow-none ",
  "cursor-not-allowed select-none text-disabled-fg group",
);

export type FieldRingLane = "focus-within" | "keyboard";

export const fieldClassesByState = (
  disabled?: boolean,
  ring: FieldRingLane = "focus-within",
  variant: FieldVariant = "default",
) =>
  /* @__PURE__ */ cn(
    disabled ? fieldDisabledClasses : ring === "keyboard" ? fieldKeyboardClasses : fieldClasses,
    variant === "flat" && flatFrameClasses,
  );

export const fieldFrameClasses = "rounded-md border-frame border-border borderless:border-0";

export const fieldAddonClasses =
  "inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] -my-px shrink-0 items-center justify-center px-3";

export const fieldTrailingClasses =
  "inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] -my-px shrink-0 items-center justify-center overflow-hidden px-3";

export const fieldInputLayoutClasses =
  "min-w-0 grow basis-0 self-stretch border-0 px-3 font-field placeholder:font-field " +
  "focus:outline-hidden";

export const fieldInputClasses = /* @__PURE__ */ cn(
  fieldInputLayoutClasses,
  "placeholder:text-inherit",
);

export const fieldInputDisabledClasses = /* @__PURE__ */ cn(
  fieldInputLayoutClasses,
  "pointer-events-none placeholder:text-inherit",
);

export const fieldContentClasses = "flex min-w-0 grow basis-0 self-stretch";

export const fieldSuffixOverlayClasses =
  "pointer-events-none absolute inset-y-0 end-0 inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] items-center justify-center overflow-hidden px-3";

export const fieldPartClasses = {
  root: fieldClasses,
  prefix: fieldAddonClasses,
  suffix: fieldTrailingClasses,
};

const fieldFloatingLabelBaseClasses =
  "pointer-events-none absolute start-3 top-0 z-10 origin-left text-sm leading-5 " +
  "translate-y-[var(--padding-snug)] transition-[translate,scale,padding] duration-sm ease-frame " +
  "group-data-[float=up]:z-20 group-data-[float=up]:-translate-y-2.5 group-data-[float=up]:scale-75";

const fieldFloatingLabelNotchClasses = "group-data-[float=up]:bg-background group-data-[float=up]:px-1.5";

export const fieldFloatingLabelClasses = /* @__PURE__ */ cn(
  fieldFloatingLabelBaseClasses,
  fieldFloatingLabelNotchClasses,
);

export const fieldLabelClasses = (
  disabled?: boolean,
  multiline?: boolean,
  variant: FieldVariant = "default",
) =>
  /* @__PURE__ */ cn(
    "block select-none text-sm font-label tracking-label case-label",
    fieldFloatingLabelBaseClasses,
    variant === "flat" ? undefined : fieldFloatingLabelNotchClasses,
    multiline && "translate-y-3",
    disabled && "text-disabled-fg",
  );

export const fieldTopLabelClasses =
  "block w-full ps-2 select-none text-sm font-label tracking-label case-label group-data-[disabled=true]:text-disabled-fg";

export const fieldChromeClasses = {
  root: "group w-full min-w-0 max-w-[20rem] [&>*+*]:mt-1",
  control: "min-w-0 flex-1 [&>*+*]:mt-1",
  label: "block ps-2 select-none text-sm font-label tracking-label case-label",
  labelTop: fieldTopLabelClasses,
  required: "text-destructive-independent",
  description: "block h-5 ps-2 text-sm leading-body font-field text-foreground",
  error:
    "pointer-events-none absolute inset-0 z-10 flex items-center overflow-hidden px-control-x rounded-md border-frame border-destructive-independent " +
    "bg-background text-sm leading-5 font-field text-destructive-independent truncate transition-opacity duration-sm opacity-0 data-[error=true]:opacity-100",
};

export const fieldChromeClassesFrom = (variant: FieldVariant = "default") =>
  variant === "flat"
    ? {
        ...fieldChromeClasses,
        error: /* @__PURE__ */ cn(fieldChromeClasses.error, flatFrameClasses),
      }
    : fieldChromeClasses;

export function Field({
  className,
  classNames,
  disabled,
  label,
  variant = "default",
  ...props
}: FieldProps & { variant?: FieldVariant }) {
  return (
    <FieldHeadless
      {...props}
      label={label}
      disabled={disabled}
      className={/* @__PURE__ */ cn(fieldClassesByState(disabled, "focus-within", variant), className)}
      classNames={mergeSlots(
        label !== null && label !== undefined ? { label: fieldLabelClasses(disabled, undefined, variant) } : {},
        classNames,
      )}
    />
  );
}
