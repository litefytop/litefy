import { CheckCircle } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function CircleCheckIcon({ children, ...rest }: ComponentProps<typeof CheckCircle>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <CheckCircle
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </CheckCircle>
  );
}
