import { Toaster as ToasterHeadless } from "../components/toast";
import type { ToastItemProps } from "../components/toast";
import { cn, mergeSlots } from "../utils/cn";



const viewportClasses =
  "pointer-events-none fixed top-4 left-1/2 z-100 m-0 flex w-full max-w-112 -translate-x-1/2 " +
  "flex-col items-center gap-1 overflow-visible bg-transparent border-0 px-4";

const toastTextTypeClasses =
  "data-[type=success]:text-success-foreground data-[type=error]:text-destructive-foreground data-[type=warning]:text-warning-foreground";

const rootClasses = /* @__PURE__ */ cn(
  "group/toast pointer-events-auto relative isolate flex w-fit min-w-0 items-start overflow-hidden",
  "max-w-[min(22rem,calc(100vw_-_1rem))]",
  "rounded-md border-frame border-border py-3 px-4 shadow-hint",
  toastTextTypeClasses,
);

const surfaceClasses =
  "pointer-events-none absolute inset-0 -z-10 isolate bg-info " +
  "data-[type=success]:bg-success data-[type=error]:bg-destructive data-[type=warning]:bg-warning";

/* icon 与 title 首行行盒中心对齐：行高走 --leading-body（1.75）、图标 1em，
   mt = (行盒高 − 图标高)/2；用算式不用字面量，行高或图标尺寸变档不漂。 */
const iconClasses =
  "shrink-0 self-start me-3 cursor-pointer text-info-foreground " +
  "mt-[calc((var(--leading-body)*1em_-_1em)/2)]";

const contentClasses = /* @__PURE__ */ cn(
  "flex min-w-0 cursor-pointer flex-col text-info-foreground group-has-[button]/toast:pr-5",
  toastTextTypeClasses,
);
const titleClasses = "max-w-full truncate font-medium";
const descriptionClasses = "mt-1 text-sm leading-5 text-wrap line-clamp-2";

const closeClasses = /* @__PURE__ */ cn(
  "absolute top-3 end-2 cursor-pointer rounded-sm p-1 text-info-foreground opacity-0",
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
