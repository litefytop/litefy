import * as React from "react";
import { CircleAlertIcon } from "../icons/icon-circle-alert";
import { CircleCheckIcon } from "../icons/icon-circle-check";
import { CircleInfoIcon } from "../icons/icon-circle-info";
import { TriangleAlertIcon } from "../icons/icon-triangle-alert";

export type CalloutVariant = "info" | "success" | "warning" | "destructive";

const glyphs: Record<CalloutVariant, React.ComponentType<React.ComponentProps<"svg">>> = {
  info: CircleInfoIcon,
  success: CircleCheckIcon,
  warning: TriangleAlertIcon,
  destructive: CircleAlertIcon,
};

const labels: Record<CalloutVariant, string> = {
  info: "Info",
  success: "Success",
  warning: "Warning",
  destructive: "Destructive",
};

export interface CalloutProps extends Omit<React.ComponentProps<"div">, "className"> {
  className?: string;
  "data-variant"?: CalloutVariant;
  label?: React.ReactNode;
  iconNode?: React.ReactNode;
  classNames?: {
    icon?: string;
    content?: string;
    label?: string;
    body?: string;
  };
  styles?: {
    icon?: React.CSSProperties;
    content?: React.CSSProperties;
    label?: React.CSSProperties;
    body?: React.CSSProperties;
  };
}

export function Callout({
  role = "note",
  "data-variant": variant = "info",
  label,
  iconNode,
  className,
  classNames,
  styles,
  children,
  ...props
}: CalloutProps) {
  const key: CalloutVariant = variant in glyphs ? variant : "info";
  const Glyph = glyphs[key];
  return (
    <div {...props} role={role} data-variant={key} className={className}>
      <span className={classNames?.icon} style={styles?.icon}>
        {iconNode ?? <Glyph />}
      </span>
      <div className={classNames?.content} style={styles?.content}>
        {label === null ? null : (
          <p className={classNames?.label} style={styles?.label}>
            {label ?? labels[key]}
          </p>
        )}
        <div className={classNames?.body} style={styles?.body}>
          {children}
        </div>
      </div>
    </div>
  );
}
