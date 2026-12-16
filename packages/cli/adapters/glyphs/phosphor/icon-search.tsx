import { MagnifyingGlass } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function SearchIcon({ children, ...rest }: ComponentProps<typeof MagnifyingGlass>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <MagnifyingGlass
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </MagnifyingGlass>
  );
}
