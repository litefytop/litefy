import { Sparkle } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function SparkleIcon({ children, ...rest }: ComponentProps<typeof Sparkle>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <Sparkle
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </Sparkle>
  );
}
