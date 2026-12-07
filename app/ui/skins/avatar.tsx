import { Avatar as AvatarHeadless } from "../components/avatar";
import type { AvatarProps } from "../components/avatar";
import { cn, mergeSlots } from "../utils/cn";

const rootClasses =
  "size-11 shrink-0 overflow-hidden rounded-disc border-hair border-border bg-muted shadow-base";

const imageClasses = "size-full object-cover";

const fallbackClasses =
  "flex size-full items-center justify-center bg-muted p-3 text-base control-label text-muted-foreground";

const skeletonDefaultClasses = "block size-full bg-muted motion-safe:animate-pulse";

const fallbackDefaultClasses = "block size-full bg-muted";

export function Avatar({ className, classNames, skeleton, fallback, ...props }: AvatarProps) {
  return (
    <AvatarHeadless
      {...props}
      className={/* @__PURE__ */ cn(rootClasses, className)}
      classNames={mergeSlots({ image: imageClasses }, classNames)}
      skeleton={skeleton ?? <span className={skeletonDefaultClasses} />}
      fallback={
        fallback === undefined ? (
          <span className={fallbackDefaultClasses} />
        ) : typeof fallback === "string" ? (
          <span className={fallbackClasses}>{fallback}</span>
        ) : (
          fallback
        )
      }
    />
  );
}
