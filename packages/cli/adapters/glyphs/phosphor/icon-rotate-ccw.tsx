import { ArrowCounterClockwise } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function RotateCcwIcon({ children, ...rest }: ComponentProps<typeof ArrowCounterClockwise>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <ArrowCounterClockwise
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </ArrowCounterClockwise>
  );
}
