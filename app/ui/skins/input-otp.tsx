import { InputOtp as InputOtpHeadless } from "../components/input-otp";
import type { InputOtpProps } from "../components/input-otp";
import { cn, mergeSlots } from "../utils/cn";

export type { InputOtpProps } from "../components/input-otp";


const groupClasses = "flex w-full min-w-0 max-w-[20rem] items-center justify-center gap-x-2";

const slotBoxClasses =
  "h-control min-w-0 flex-1 max-w-[var(--width-control)] rounded-md border-hair border-border";
const slotClasses = /* @__PURE__ */ cn(
  slotBoxClasses,
  "text-foreground text-center text-label leading-label font-strong outline-none shadow-frame motion-frame focus:focus-ring",
  "field-invalid aria-[invalid=true]:text-destructive-independent",
);
const slotDisabledClasses = /* @__PURE__ */ cn(
  slotBoxClasses,
  "cursor-not-allowed bg-disabled text-center text-label leading-label font-strong text-disabled-foreground shadow-frame",
);

export function InputOtp({ className, classNames, disabled, ...props }: InputOtpProps) {
  return (
    <InputOtpHeadless
      {...props}
      disabled={disabled}
      className={/* @__PURE__ */ cn(groupClasses, className)}
      classNames={mergeSlots({ slot: disabled ? slotDisabledClasses : slotClasses }, classNames)}
    />
  );
}
