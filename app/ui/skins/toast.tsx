import { Toaster as ToasterHeadless } from "../components/toast";
import type { ToastItemProps } from "../components/toast";
import { cn, mergeSlots } from "../utils/cn";

const viewportClasses = /* @__PURE__ */ cn(
  "pointer-events-none fixed top-8 left-1/2 z-100 m-0 flex w-full max-w-112 -translate-x-1/2",
  "right-auto bottom-auto flex-col items-center gap-2 overflow-visible bg-transparent border-0 px-4",
);

const stackClasses = /* @__PURE__ */ cn(
  "transition-[translate,scale] duration-md",
  "data-[stacked]:absolute data-[stacked]:z-0 data-[stacked]:top-0 data-[stacked]:left-0 data-[stacked]:right-0 data-[stacked]:mx-auto",
  "data-[stacked]:origin-top data-[stacked]:pointer-events-none",
  "data-[depth='1']:data-[stacked]:-translate-y-1.5 data-[depth='1']:data-[stacked]:scale-[0.97]",
  "data-[depth='2']:data-[stacked]:-translate-y-3 data-[depth='2']:data-[stacked]:scale-[0.94]",
);

const rootClasses = /* @__PURE__ */ cn(
  "group/toast pointer-events-auto relative isolate z-10 flex w-fit min-w-0 items-center gap-2 overflow-hidden",
  "max-w-[min(22rem,calc(100vw_-_2rem))]",
  "rounded-md border-frame border-border bg-background py-2 px-3 text-sm text-foreground shadow-hint",
  "cursor-pointer focus-visible:focus-ring",
  stackClasses,
);

const surfaceClasses = "pointer-events-none absolute inset-0 -z-10 isolate bg-background";

const progressClasses = "pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary";

const iconClasses = /* @__PURE__ */ cn(
  "shrink-0 cursor-pointer text-info-independent",
  "data-[type=success]:text-success-independent data-[type=error]:text-destructive-independent data-[type=warning]:text-warning-independent",
);

const contentClasses = /* @__PURE__ */ cn(
  "min-w-0 cursor-pointer truncate group-has-[button]/toast:pr-5",
  "group-data-[tapped]/toast:whitespace-normal group-data-[expanded=true]/toast:whitespace-normal",
  "group-data-[tapped]/toast:wrap-anywhere group-data-[expanded=true]/toast:wrap-anywhere",
);

const closeClasses = /* @__PURE__ */ cn(
  "absolute top-1.5 end-1.5 cursor-pointer rounded-sm p-1 text-foreground opacity-0",
  "transition-opacity duration-sm group-hover/toast:opacity-100 group-data-[tapped]/toast:opacity-100 focus-visible:opacity-100",
  "after:absolute after:inset-[calc(50%-var(--height-control)/2)] after:content-['']",
);

const skinClassNames = {
  root: rootClasses,
  surface: surfaceClasses,
  progress: progressClasses,
  icon: iconClasses,
  content: contentClasses,
  close: closeClasses,
};

function withSkin(options: ToastItemProps): ToastItemProps {
  return { ...options, classNames: mergeSlots(skinClassNames, options.classNames) };
}

export const Toaster = /* @__PURE__ */ Object.assign(
  function Toaster({ className, ...props }: Parameters<typeof ToasterHeadless>[0]) {
    return <ToasterHeadless {...props} className={/* @__PURE__ */ cn(viewportClasses, className)} />;
  },
  {
    success: (options: ToastItemProps) => ToasterHeadless.success(withSkin(options)),
    error: (options: ToastItemProps) => ToasterHeadless.error(withSkin(options)),
    warning: (options: ToastItemProps) => ToasterHeadless.warning(withSkin(options)),
    info: (options: ToastItemProps) => ToasterHeadless.info(withSkin(options)),
    promise: ((fn, data) =>
      ToasterHeadless.promise(fn, {
        ...data,
        classNames: mergeSlots(skinClassNames, data.classNames),
      })) as typeof ToasterHeadless.promise,
    dismiss: (...args: Parameters<typeof ToasterHeadless.dismiss>) => ToasterHeadless.dismiss(...args),
  },
);
