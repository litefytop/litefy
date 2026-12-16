import { CircleNotch } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function Loader2Icon({ children, ...rest }: ComponentProps<typeof CircleNotch>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <CircleNotch
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </CircleNotch>
  );
}
