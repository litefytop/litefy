import { Toaster as ToasterHeadless } from "../components/toast";
import type { ToastItemProps } from "../components/toast";
import { cn, mergeSlots } from "../utils/cn";



const viewportClasses =
  "pointer-events-none fixed top-4 left-1/2 z-100 m-0 flex w-full max-w-112 -translate-x-1/2 " +
  "flex-col items-center gap-1 overflow-visible bg-transparent border-0 px-4";

const toastTextTypeClasses =
  "data-[type=success]:text-success-foreground data-[type=error]:text-destructive-foreground data-[type=warning]:text-warning-foreground";

const rootClasses = /* @__PURE__ */ cn(
  "group/toast pointer-events-auto relative isolate flex w-fit min-w-0 items-center overflow-hidden",
  "max-w-[min(20rem,calc(100vw_-_1rem))]",
  "rounded-md border-frame border-border py-2 px-3 shadow-hint",
  toastTextTypeClasses,
);

const surfaceClasses =
  "pointer-events-none absolute inset-0 -z-10 isolate bg-info " +
  "data-[type=success]:bg-success data-[type=error]:bg-destructive data-[type=warning]:bg-warning";

const iconClasses = "shrink-0 self-center me-3 cursor-pointer text-info-foreground";

const contentClasses = /* @__PURE__ */ cn(
  "flex min-w-0 cursor-pointer flex-col text-info-foreground group-has-[button]/toast:pr-5",
  toastTextTypeClasses,
);
const titleClasses = "max-w-full truncate font-medium";
const descriptionClasses = "mt-1 hidden max-w-full truncate text-sm leading-5 group-data-[tapped]/toast:block";

const closeClasses = /* @__PURE__ */ cn(
  "absolute top-1/2 end-2 -translate-y-1/2 cursor-pointer rounded-sm p-1 text-info-foreground opacity-0",
  "transition-opacity duration-sm group-hover/toast:opacity-100 group-data-[tapped]/toast:opacity-100 focus-visible:opacity-100",
  "after:absolute after:inset-[calc(50%-var(--height-control)/2)] after:content-['']",
);

const skinClassNames = {
  root: rootClasses,
  surface: surfaceClasses,
  icon: iconClasses,
  content: contentClasses,
  title: titleClasses,
  description: descriptionClasses,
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
