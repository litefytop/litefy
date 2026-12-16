import { X } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function XIcon({ children, ...rest }: ComponentProps<typeof X>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <X
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </X>
  );
}
