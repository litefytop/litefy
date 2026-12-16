import { CaretUp } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function ChevronUpIcon({ children, ...rest }: ComponentProps<typeof CaretUp>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <CaretUp
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </CaretUp>
  );
}
