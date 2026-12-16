import { CaretDoubleLeft } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function ChevronsLeftIcon({ children, ...rest }: ComponentProps<typeof CaretDoubleLeft>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <CaretDoubleLeft
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </CaretDoubleLeft>
  );
}
