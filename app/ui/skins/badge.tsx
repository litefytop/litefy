import * as React from "react";
import { cn } from "../utils/cn";

export interface BadgeProps extends Omit<React.ComponentProps<"div">, "className"> {
  className?: string;
  label?: React.ReactNode;
  classNames?: {
    label?: string;
  };
  styles?: {
    label?: React.CSSProperties;
  };
}

const rootClasses =
  "relative inline-flex size-11 items-center justify-center rounded-sm bg-muted text-muted-fg shadow-subtle";

const labelBaseClasses =
  "absolute top-0 right-0 inline-flex size-3 translate-x-1/2 -translate-y-1/2 " +
  "items-center justify-center rounded-md bg-primary";
const labelClasses = /* @__PURE__ */ cn(
  labelBaseClasses,
  "text-primary-fg text-sm/none tabular-nums font-label tracking-label case-label shadow-subtle truncate",
  "not-empty:h-auto not-empty:w-auto not-empty:min-h-3.5 not-empty:min-w-3.5 not-empty:px-2",
);

export function Badge({ className, classNames, label, styles, children, ...props }: BadgeProps) {
  return (
    <div {...props} className={/* @__PURE__ */ cn(rootClasses, className)}>
      <span className={/* @__PURE__ */ cn(labelClasses, classNames?.label)} style={styles?.label}>
        {label}
      </span>
      {children}
    </div>
  );
}
