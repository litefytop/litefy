import { ArrowsHorizontal } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function MoveHorizontalIcon({ children, ...rest }: ComponentProps<typeof ArrowsHorizontal>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <ArrowsHorizontal
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </ArrowsHorizontal>
  );
}
