import { CaretRight } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function ChevronRightIcon({ children, ...rest }: ComponentProps<typeof CaretRight>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <CaretRight
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </CaretRight>
  );
}
