import { ArrowRight } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function ArrowRightIcon({ children, ...rest }: ComponentProps<typeof ArrowRight>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <ArrowRight
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </ArrowRight>
  );
}
