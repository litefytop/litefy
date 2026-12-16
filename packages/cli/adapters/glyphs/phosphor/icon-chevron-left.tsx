import { CaretLeft } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function ChevronLeftIcon({ children, ...rest }: ComponentProps<typeof CaretLeft>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <CaretLeft
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </CaretLeft>
  );
}
