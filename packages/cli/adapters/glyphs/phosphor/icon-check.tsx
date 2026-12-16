import { Check } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function CheckIcon({ children, ...rest }: ComponentProps<typeof Check>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <Check
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </Check>
  );
}
