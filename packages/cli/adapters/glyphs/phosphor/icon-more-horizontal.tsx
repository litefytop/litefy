import { DotsThree } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function MoreHorizontalIcon({ children, ...rest }: ComponentProps<typeof DotsThree>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <DotsThree
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </DotsThree>
  );
}
