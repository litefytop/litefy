import { DotsSixVertical } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function GripVerticalIcon({ children, ...rest }: ComponentProps<typeof DotsSixVertical>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <DotsSixVertical
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </DotsSixVertical>
  );
}
