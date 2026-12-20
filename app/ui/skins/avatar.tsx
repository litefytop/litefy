import * as React from "react";
import { Image as ImageHeadless, type ImageProps } from "../components/image";
import { cn, mergeSlots } from "../utils/cn";

const rootClasses =
  "size-11 shrink-0 overflow-hidden rounded-md border-hair border-border bg-muted shadow-base";

const imageClasses = "size-full object-cover";

const fallbackClasses =
  "flex size-full items-center justify-center bg-muted p-3 text-base font-label tracking-label case-label text-muted-fg";

const skeletonDefaultClasses = "block size-full bg-skeleton skeleton";

const fallbackDefaultClasses = "block size-full bg-muted";

export interface AvatarProps extends Omit<ImageProps, "src" | "className" | "style"> {
  className?: string;
  style?: React.CSSProperties;
  src?: string;
}

export function Avatar({ className, style, loadingNode, fallback, src, classNames, ...props }: AvatarProps) {
  return (
    <ImageHeadless
      {...props}
      src={src ?? ""}
      loadingNode={loadingNode ?? <span className={skeletonDefaultClasses} />}
      fallback={
        fallback === undefined ? (
          <span className={fallbackDefaultClasses} />
        ) : typeof fallback === "string" ? (
          <span className={fallbackClasses}>{fallback}</span>
        ) : (
          fallback
        )
      }
      className={/* @__PURE__ */ cn(rootClasses, className)}
      style={style}
      classNames={mergeSlots({ view: imageClasses }, classNames)}
    />
  );
}
