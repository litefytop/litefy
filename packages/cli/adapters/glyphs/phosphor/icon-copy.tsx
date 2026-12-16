import { Copy } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function CopyIcon({ children, ...rest }: ComponentProps<typeof Copy>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <Copy
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </Copy>
  );
}
