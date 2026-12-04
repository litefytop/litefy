import { NumberRangeInput as NumberRangeInputHeadless } from "@/ui";
import type { NumberRangeInputProps } from "@/ui";
import { cn } from "../utils/cn";

const rootClasses =
  "flex w-fit min-h-control items-center gap-x-1 rounded-md border-frame border-border " +
  "bg-background text-foreground shadow-frame focus-within:focus-ring px-2";

const rootDisabledClasses =
  "flex w-fit min-h-control items-center gap-x-1 rounded-md border-frame border-border " +
  "bg-disabled text-disabled-foreground shadow-frame cursor-not-allowed select-none px-2";

const inputBaseClasses =
  "w-[5ch] min-w-0 border-0 bg-transparent p-0 text-center font-field text-sm leading-5 " +
  "placeholder:font-field placeholder:text-inherit outline-none selection:bg-primary selection:text-primary-foreground";

const separatorBaseClasses = "shrink-0 text-sm leading-5";

export const numberRangeInputClasses = {
  root: rootClasses,
  input: cn(inputBaseClasses, "text-foreground"),
  separator: cn(separatorBaseClasses, "text-foreground"),
};

const disabledClasses = {
  root: rootDisabledClasses,
  input: cn(inputBaseClasses, "text-disabled-foreground pointer-events-none"),
  separator: cn(separatorBaseClasses, "text-disabled-foreground"),
};

export function numberRangeInputSkinProps({
  disabled,
}: {
  disabled?: boolean;
} = {}): { className: string; classNames: { input: string; separator: string } } {
  return disabled
    ? { className: disabledClasses.root, classNames: { input: disabledClasses.input, separator: disabledClasses.separator } }
    : { className: numberRangeInputClasses.root, classNames: { input: numberRangeInputClasses.input, separator: numberRangeInputClasses.separator } };
}

export function NumberRangeInput({ className, classNames, disabled, ...props }: NumberRangeInputProps) {
  const skin = numberRangeInputSkinProps({ disabled });
  return (
    <NumberRangeInputHeadless
      {...props}
      disabled={disabled}
      className={cn(skin.className, className)}
      classNames={{
        input: cn(skin.classNames.input, classNames?.input),
        separator: cn(skin.classNames.separator, classNames?.separator),
      }}
    />
  );
}
