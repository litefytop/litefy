import { EyeSlash } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function EyeOffIcon({ children, ...rest }: ComponentProps<typeof EyeSlash>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <EyeSlash
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </EyeSlash>
  );
}
