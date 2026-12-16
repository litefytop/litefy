import type { ComponentProps } from "react";

export function CircleInfoIcon({ className, children, ...rest }: ComponentProps<"svg">) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={!children && !a11y ? "true" : undefined}
      className={className}
      {...rest}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
      {children}
    </svg>
  );
}
