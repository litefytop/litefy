import { Warning } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function TriangleAlertIcon({ children, ...rest }: ComponentProps<typeof Warning>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <Warning
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </Warning>
  );
}
