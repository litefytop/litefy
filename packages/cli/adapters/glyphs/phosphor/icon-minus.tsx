import { Minus } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function MinusIcon({ children, ...rest }: ComponentProps<typeof Minus>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <Minus
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </Minus>
  );
}
