import { WarningCircle } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function CircleAlertIcon({ children, ...rest }: ComponentProps<typeof WarningCircle>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <WarningCircle
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </WarningCircle>
  );
}
