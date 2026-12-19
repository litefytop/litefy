import { Callout as CalloutHeadless } from "../components/callout";
import type { CalloutProps } from "../components/callout";
import { cn, mergeSlots } from "../utils/cn";

const rootClasses =
  "flex w-full min-w-0 items-start gap-x-2 px-3 py-snug rounded-md text-label leading-6 font-label";

const iconClasses = "inline-flex shrink-0 mt-1";

const contentClasses = "min-w-0 flex-1";

const labelClasses = "font-strong";

const tone = {
  info: { box: "bg-info text-info-fg border-s-4 border-s-info-border", mark: "text-info-fg" },
  success: { box: "bg-success text-success-fg border-s-4 border-s-success-border", mark: "text-success-fg" },
  warning: { box: "bg-warning text-warning-fg border-s-4 border-s-warning-border", mark: "text-warning-fg" },
  destructive: { box: "bg-destructive text-destructive-fg border-s-4 border-s-destructive-border", mark: "text-destructive-fg" },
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
