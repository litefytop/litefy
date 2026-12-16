import { Calendar } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function CalendarIcon({ children, ...rest }: ComponentProps<typeof Calendar>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <Calendar
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </Calendar>
  );
}
