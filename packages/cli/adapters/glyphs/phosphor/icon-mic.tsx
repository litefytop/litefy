import { Microphone } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function MicIcon({ children, ...rest }: ComponentProps<typeof Microphone>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <Microphone
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </Microphone>
  );
}
