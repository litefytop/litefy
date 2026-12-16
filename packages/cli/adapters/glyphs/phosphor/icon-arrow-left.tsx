import { ArrowLeft } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function ArrowLeftIcon({ children, ...rest }: ComponentProps<typeof ArrowLeft>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <ArrowLeft
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </ArrowLeft>
  );
}
