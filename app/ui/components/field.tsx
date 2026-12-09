"use client";
import * as React from "react";
import { type GroupProps } from "./group";

export interface FieldProps
  extends Omit<GroupProps, "children" | "prefix" | `data-${string}`> {
  children: React.ReactNode;
  [key: `data-${string}`]: string | number | null | undefined | true;
  label?: React.ReactNode;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  filled?: boolean;
  focused?: boolean;
  invalid?: boolean;
  disabled?: boolean;
  classNames?: {
    label?: string;
    prefix?: string;
    suffix?: string;
  };
  styles?: {
    label?: React.CSSProperties;
    prefix?: React.CSSProperties;
    suffix?: React.CSSProperties;
  };
}

const hasNode = (node: React.ReactNode) =>
  node !== undefined && node !== null && node !== false && node !== "";

export function Field({
  className,
  children,
  label,
  prefix,
  suffix,
  filled,
  focused,
  invalid,
  disabled,
  classNames,
  styles,
  onFocusCapture,
  onBlurCapture,
  ...props
}: FieldProps) {
  const [localFocused, setLocalFocused] = React.useState(false);
  const labeled = hasNode(label);
  const float = labeled && (hasNode(prefix) || Boolean(focused) || localFocused || Boolean(filled));
  return (
    <div
      role="group"
      {...props}
      className={className}
      data-float={float ? "up" : "down"}
      data-labeled={labeled || undefined}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      onFocusCapture={(event) => {
        setLocalFocused(true);
        onFocusCapture?.(event);
      }}
      onBlurCapture={(event) => {
        setLocalFocused(false);
        onBlurCapture?.(event);
      }}
    >
      {labeled ? (
        <span className={classNames?.label} style={styles?.label}>
          {label}
        </span>
      ) : null}
      {hasNode(prefix) ? (
        <span className={classNames?.prefix} style={styles?.prefix}>
          {prefix}
        </span>
      ) : null}
      {children}
      {hasNode(suffix) ? (
        <span className={classNames?.suffix} style={styles?.suffix}>
          {suffix}
        </span>
      ) : null}
    </div>
  );
}
