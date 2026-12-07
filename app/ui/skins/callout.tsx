import * as React from "react";
import { icons } from "../components/icons";
import type { IconName } from "../components/icons";
import { cn } from "../utils/cn";

export interface CalloutProps extends Omit<React.ComponentProps<"div">, "className"> {
  className?: string;
  "data-variant"?: "info" | "success" | "warning" | "destructive";
}

const meta: Record<Exclude<NonNullable<CalloutProps["data-variant"]>, undefined>, { name: IconName; label: string }> = {
  info: { name: "circleInfo", label: "Info" },
  success: { name: "circleCheck", label: "Success" },
  warning: { name: "triangleAlert", label: "Warning" },
  destructive: { name: "circleAlert", label: "Destructive" },
};

const tone = {
  info: { box: "bg-info text-info-foreground border-s-4 border-s-info-foreground", mark: "text-info-foreground" },
  success: { box: "bg-success text-success-foreground border-s-4 border-s-success-foreground", mark: "text-success-foreground" },
  warning: { box: "bg-warning text-warning-foreground border-s-4 border-s-warning-foreground", mark: "text-warning-foreground" },
  destructive: { box: "bg-destructive text-destructive-foreground border-s-4 border-s-destructive-foreground", mark: "text-destructive-foreground" },
};

const boxClasses =
  "flex w-full min-w-0 items-start gap-x-2 px-3 py-snug rounded-md text-label leading-6 font-label";

const iconClasses = "size-4 shrink-0 mt-1";

const titleClasses = "font-strong";

export function Callout({
  role = "note",
  "data-variant": variant = "info",
  className,
  children,
  ...props
}: CalloutProps) {
  const key = (variant && variant in meta ? variant : "info") as keyof typeof meta;
  const { name, label } = meta[key];
  const Icon = icons[name];
  const tones = tone[key];
  return (
    <div {...props} role={role} data-variant={variant} className={/* @__PURE__ */ cn(boxClasses, tones.box, className)}>
      <Icon aria-hidden className={/* @__PURE__ */ cn(iconClasses, tones.mark)} />
      <div className="min-w-0 flex-1">
        <p className={/* @__PURE__ */ cn(titleClasses, tones.mark)}>{label}</p>
        <div>{children}</div>
      </div>
    </div>
  );
}
