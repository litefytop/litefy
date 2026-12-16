import { Pagination as PaginationHeadless } from "../components/pagination";
import type { PaginationProps } from "../components/pagination";
import { cn, mergeStateSlots } from "../utils/cn";
import { buttonInlineClasses } from "./button";

const controlsClasses = "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-2";

const pageSizeLabelClasses =
  "shrink-0 whitespace-nowrap text-sm leading-5 text-foreground";

const summaryClasses =
  "max-w-full shrink-0 text-sm leading-5 font-field text-foreground";

const bodyClasses = "flex grow min-w-0 items-center gap-x-2";

const actionsClasses = "ml-auto flex items-center gap-x-2";

const statusBarClasses =
  "flex w-full flex-wrap items-center gap-x-4 gap-y-1 text-sm leading-5 text-foreground";

const pageSizeClasses =
  "h-control w-auto shrink-0 rounded-md border-hair border-border bg-background px-3 text-sm text-foreground shadow-frame motion-frame focus-visible:focus-ring";

const pageInputClasses =
  "h-control w-14 shrink-0 rounded-md border-hair border-border bg-background px-2 text-center text-sm tabular-nums text-foreground shadow-frame focus-visible:focus-ring";

const pageTotalClasses =
  "shrink-0 whitespace-nowrap text-sm leading-5 tabular-nums text-foreground";


const navClasses = /* @__PURE__ */ cn(
  buttonInlineClasses,
  "h-control cursor-pointer text-foreground focus-visible:focus-ring pure-icon w-control text-sm",
  "[&_svg]:flex-none",
);
const navDisabledClasses = /* @__PURE__ */ cn(
  buttonInlineClasses,
  "h-control cursor-not-allowed text-disabled-fg pure-icon w-control text-sm",
  "[&_svg]:flex-none",
);
const boundaryClasses = navClasses;
const boundaryDisabledClasses = navDisabledClasses;


export function Pagination({ className, classNames, summary, ...props }: PaginationProps) {
  return (
    <PaginationHeadless
      {...props}
      summary={summary}
      className={/* @__PURE__ */ cn(
        "flex w-full min-w-0 flex-wrap items-center gap-x-2 gap-y-2",
        className,
      )}
      classNames={mergeStateSlots(
        {
          statusBar: statusBarClasses,
          pageSizeLabel: pageSizeLabelClasses,
          pageSize: pageSizeClasses,
          body: bodyClasses,
          summary: summaryClasses,
          controls: controlsClasses,
          actions: actionsClasses,
          nav: ({ disabled }) => disabled ? navDisabledClasses : navClasses,
          boundary: ({ disabled }) => disabled ? boundaryDisabledClasses : boundaryClasses,
          pageInput: pageInputClasses,
          pageTotal: pageTotalClasses,
        },
        classNames,
      )}
    />
  );
}
