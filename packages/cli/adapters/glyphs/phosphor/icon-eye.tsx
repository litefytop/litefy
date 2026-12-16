import { Eye } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function EyeIcon({ children, ...rest }: ComponentProps<typeof Eye>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <Eye
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </Eye>
  );
}
