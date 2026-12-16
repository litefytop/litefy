import { ThumbsDown } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function ThumbsDownIcon({ children, ...rest }: ComponentProps<typeof ThumbsDown>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <ThumbsDown
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </ThumbsDown>
  );
}
