import { XCircle } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function CircleXIcon({ children, ...rest }: ComponentProps<typeof XCircle>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <XCircle
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </XCircle>
  );
}
