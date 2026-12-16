import { ArrowsDownUp } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function ArrowUpDownIcon({ children, ...rest }: ComponentProps<typeof ArrowsDownUp>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <ArrowsDownUp
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </ArrowsDownUp>
  );
}
