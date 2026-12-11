import { Callout as CalloutHeadless } from "../components/callout";
import type { CalloutProps } from "../components/callout";
import { cn, mergeSlots } from "../utils/cn";

const rootClasses =
  "flex w-full min-w-0 items-start gap-x-2 px-3 py-snug rounded-md text-label leading-6 font-label";

const iconClasses = "inline-flex shrink-0 mt-1";

const contentClasses = "min-w-0 flex-1";

const labelClasses = "font-strong";

const tone = {
  info: { box: "bg-info text-info-foreground border-s-4 border-s-info-foreground", mark: "text-info-foreground" },
  success: { box: "bg-success text-success-foreground border-s-4 border-s-success-foreground", mark: "text-success-foreground" },
  warning: { box: "bg-warning text-warning-foreground border-s-4 border-s-warning-foreground", mark: "text-warning-foreground" },
  destructive: { box: "bg-destructive text-destructive-foreground border-s-4 border-s-destructive-foreground", mark: "text-destructive-foreground" },
} as const;

export function Callout({ className, classNames, "data-variant": variant = "info", ...props }: CalloutProps) {
  const tones = variant in tone ? tone[variant as keyof typeof tone] : tone.info;
  return (
    <CalloutHeadless
      {...props}
      data-variant={variant}
      className={/* @__PURE__ */ cn(rootClasses, tones.box, className)}
      classNames={mergeSlots(
        {
          icon: /* @__PURE__ */ cn(iconClasses, tones.mark),
          content: contentClasses,
          label: /* @__PURE__ */ cn(labelClasses, tones.mark),
        },
        classNames,
      )}
    />
  );
}

export type { CalloutProps };
