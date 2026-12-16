import { ArrowUp } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function ArrowUpIcon({ children, ...rest }: ComponentProps<typeof ArrowUp>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <ArrowUp
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </ArrowUp>
  );
}
