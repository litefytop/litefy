import { Toaster as ToasterHeadless } from "../components/toast";
import type { ToastItemProps } from "../components/toast";
import { cn, mergeSlots } from "../utils/cn";

/* 视口：顶部居中（Semi stack 口径）。原生 popover 的 UA 样式必须四边显式中和——
   UA 的 `inset: 0` 会让容器撑满视口、卡片被顶到视口顶端。 */
const viewportClasses = /* @__PURE__ */ cn(
  "pointer-events-none fixed top-8 left-1/2 z-100 m-0 flex w-full max-w-112 -translate-x-1/2",
  "right-auto bottom-auto flex-col items-center gap-2 overflow-visible bg-transparent border-0 px-4",
);

/* 折叠态：最新一条在 DOM 首位（`z-10`）压住后面的旧卡，旧卡叠在它身后并向上探出 6px 一级，
   hover / 聚焦展开归位到纵列。旧卡不在流里，容器高度只等于最前一张，遮挡面最小。 */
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
  stackClasses,
);

/* 语义色只上图标：常规卡面 + 语义独立文字色（-independent 保证在普通底上可读）。 */
const surfaceClasses = "pointer-events-none absolute inset-0 -z-10 isolate bg-background";

/* 单行口径：一句话一条，文字单行省略；图标与文字在 36px 高卡内垂直居中。 */
const iconClasses = /* @__PURE__ */ cn(
  "shrink-0 cursor-pointer text-info-independent",
  "data-[type=success]:text-success-independent data-[type=error]:text-destructive-independent data-[type=warning]:text-warning-independent",
);

const contentClasses = "min-w-0 cursor-pointer truncate group-has-[button]/toast:pr-5";

const closeClasses = /* @__PURE__ */ cn(
  "absolute top-1.5 end-1.5 cursor-pointer rounded-sm p-1 text-foreground opacity-0",
  "transition-opacity duration-sm group-hover/toast:opacity-100 group-data-[tapped]/toast:opacity-100 focus-visible:opacity-100",
  "after:absolute after:inset-[calc(50%-var(--height-control)/2)] after:content-['']",
);

const skinClassNames = {
  root: rootClasses,
  surface: surfaceClasses,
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
