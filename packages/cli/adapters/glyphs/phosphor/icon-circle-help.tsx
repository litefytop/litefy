import { Question } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function CircleHelpIcon({ children, ...rest }: ComponentProps<typeof Question>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <Question
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </Question>
  );
}
