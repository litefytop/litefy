import { ThumbsUp } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function ThumbsUpIcon({ children, ...rest }: ComponentProps<typeof ThumbsUp>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <ThumbsUp
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </ThumbsUp>
  );
}
