import { Plus } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function PlusIcon({ children, ...rest }: ComponentProps<typeof Plus>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <Plus
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </Plus>
  );
}
