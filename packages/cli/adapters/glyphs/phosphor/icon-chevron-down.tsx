import { CaretDown } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function ChevronDownIcon({ children, ...rest }: ComponentProps<typeof CaretDown>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <CaretDown
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </CaretDown>
  );
}
