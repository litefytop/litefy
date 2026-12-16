import { CaretDoubleRight } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function ChevronsRightIcon({ children, ...rest }: ComponentProps<typeof CaretDoubleRight>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <CaretDoubleRight
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </CaretDoubleRight>
  );
}
