import { Pagination as PaginationHeadless } from "../components/pagination";
import type { PaginationProps } from "../components/pagination";
import { cn, mergeStateSlots } from "../utils/cn";
import { buttonInlineClasses } from "./button";

const denseControlsClasses =
  "[--height-control:2rem] [--height-field:2rem] [--width-control:2rem] [--size-control:2rem] [--min-width-control:2rem]";

const controlsClasses = "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-2";

const pageSizeLabelClasses =
  "shrink-0 whitespace-nowrap text-sm leading-5 text-foreground";

const summaryClasses =
  "max-w-full shrink-0 text-sm leading-5 font-field text-foreground";

const bodyClasses = "flex min-w-0 items-center gap-x-2";

const actionsClasses = "flex items-center gap-x-1.5";

const statusBarClasses =
  "flex w-full flex-wrap items-center justify-start gap-x-4 gap-y-1 text-sm leading-5 text-foreground";

const pageSizeClasses =
  "h-control w-auto shrink-0 rounded-none border-hair border-border bg-background px-2.5 text-sm text-foreground shadow-frame motion-frame focus-visible:focus-ring";

const pageInputClasses =
  "h-control w-11 shrink-0 rounded-none border-hair border-border bg-background px-1 text-center text-sm leading-5 tabular-nums text-foreground shadow-frame motion-frame focus-visible:focus-ring";

const pageTotalClasses =
  "shrink-0 whitespace-nowrap text-sm leading-5 tabular-nums text-foreground";


const navClasses = /* @__PURE__ */ cn(
  buttonInlineClasses,
  "h-control w-control cursor-pointer rounded-none text-foreground focus-visible:focus-ring pure-icon text-sm",
  "hover:bg-accent hover:text-accent-fg",
  "[&_svg]:flex-none",
);
const navDisabledClasses = /* @__PURE__ */ cn(
  buttonInlineClasses,
  "h-control w-control cursor-not-allowed rounded-none text-disabled-fg pure-icon text-sm",
  "[&_svg]:flex-none",
);


export function Pagination({ className, classNames, summary, ...props }: PaginationProps) {
  return (
    <PaginationHeadless
      {...props}
      summary={summary}
      className={/* @__PURE__ */ cn(
        "flex w-full min-w-0 flex-wrap items-center justify-end gap-x-2 gap-y-2",
        denseControlsClasses,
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
          pageInput: pageInputClasses,
          pageTotal: pageTotalClasses,
        },
        classNames,
      )}
    />
  );
}