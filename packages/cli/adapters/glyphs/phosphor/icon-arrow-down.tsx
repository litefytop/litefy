import { ArrowDown } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function ArrowDownIcon({ children, ...rest }: ComponentProps<typeof ArrowDown>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <ArrowDown
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </ArrowDown>
  );
}
