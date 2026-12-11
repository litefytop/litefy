import { Image as ImageHeadless } from "../components/image";
import type { ImageProps } from "../components/image";
import { cn, mergeSlots } from "../utils/cn";


const rootClasses =
  "relative overflow-hidden border-control border-border bg-muted shadow-surface data-[zoom=true]:cursor-zoom-in";

const viewClasses = "absolute inset-0 h-full w-full object-cover";

const previewClasses = "absolute inset-0 h-full w-full object-cover";

const skeletonDefaultClasses =
  "absolute inset-0 bg-muted motion-safe:animate-pulse";

const zoomClasses =
  "h-dvh w-full max-w-none max-h-none m-0 place-items-center open:grid border-0 bg-transparent p-0 backdrop:bg-[rgba(0,0,0,0.6)]";

const fullClasses =
  "[grid-area:1/1] block max-h-[90dvh] max-w-[90dvw] object-contain rounded-lg shadow-elevated";

const closeClasses =
  "fixed top-4 right-4 z-10 grid size-9 cursor-pointer place-items-center rounded-disc border-hair border-border bg-muted text-muted-foreground shadow-base hover:bg-accent hover:text-accent-foreground focus-visible:focus-ring [&_svg]:size-4";

export const imagePartClasses = { root: rootClasses, view: viewClasses, preview: previewClasses };

export function Image({ className, classNames, loadingNode, ...props }: ImageProps) {
  return (
    <ImageHeadless
      {...props}
      loadingNode={loadingNode ?? <span className={skeletonDefaultClasses} />}
      className={/* @__PURE__ */ cn(rootClasses, className)}
      classNames={mergeSlots(
        {
          view: viewClasses,
          preview: previewClasses,
          zoom: zoomClasses,
          full: fullClasses,
          close: closeClasses,
        },
        classNames,
      )}
    />
  );
}
