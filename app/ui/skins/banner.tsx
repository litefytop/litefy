import { Banner as BannerHeadless } from "../components/banner";
import type { BannerProps } from "../components/banner";
import { buttonInlineClasses } from "./button";
import { cn, mergeSlots } from "../utils/cn";


const rootClasses =
  "w-full min-w-0 flex items-center bg-muted text-muted-foreground " +
  "text-base leading-relaxed font-field tracking-label case-label";

const viewportClasses = "flex-1 min-w-0 overflow-hidden";

const trackClasses = "flex w-max items-center";

const itemClasses = "inline-flex shrink-0 items-center gap-x-4 px-12";

const closeClasses = /* @__PURE__ */ cn(
  buttonInlineClasses,
  "h-control cursor-pointer text-muted-foreground px-2 focus-visible:focus-ring",
  "bg-muted absolute end-0 top-1/2 -translate-y-1/2",
);

export function Banner({ className, classNames, closable, ...props }: BannerProps) {
  return (
    <BannerHeadless
      {...props}
      closable={closable}
      className={/* @__PURE__ */ cn(
        rootClasses,
        closable && "relative min-h-control",
        className,
      )}
      classNames={mergeSlots(
        {
          viewport: viewportClasses,
          track: trackClasses,
          item: itemClasses,
          close: closeClasses,
        },
        classNames,
      )}
    />
  );
}
