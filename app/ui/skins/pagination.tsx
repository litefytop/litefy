import { Pagination as PaginationHeadless } from "../components/pagination";
import type { PaginationProps } from "../components/pagination";
import { cn, mergeStateSlots } from "../utils/cn";
import { buttonInlineClasses } from "./button";

/* 分页条密集聚拢：就地重答高度/方控令牌使整条分页压到 28px（与表内面板齐高），
   令牌仅本组件作用域消费 */
const paginationDenseTokenClasses =
  "[--height-control:var(--height-compact)] [--height-field:var(--height-compact)] " +
  "[--width-control:var(--height-compact)] [--size-control:var(--height-compact)] [--min-width-control:var(--height-compact)]";


const controlsClasses = "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-2";

/* 页码列两端对齐（用户定 2026-12-11）：grow 撑满 controls 剩余行宽，
   首页靠列首、末页靠列尾，中间页码与省略号摊开；gap-x-2 为拥挤时最小间距兜底 */
const pagesClasses =
  "hidden @3xl:flex grow min-w-0 items-center justify-between gap-x-2";

const pageInputClasses =
  "w-11 shrink-0 rounded-sm border-hair border-border bg-background px-1 py-1 text-center text-sm leading-5 tabular-nums text-foreground shadow-frame focus-visible:focus-ring @3xl:hidden";

const pageTotalClasses =
  "shrink-0 whitespace-nowrap text-sm leading-5 tabular-nums text-foreground @3xl:hidden";

const summaryClasses =
  "max-w-full shrink-0 text-sm leading-5 font-field text-foreground";

/* 状态栏（AG Grid 同款）：w-full 独占一行、把 controls 挤到下一行，条目间距按状态项分列 */
const statusBarClasses =
  "flex w-full flex-wrap items-center gap-x-4 gap-y-1 text-sm leading-5 text-foreground";

/* 页大小选择器（用户定 2026-12-10）：原生 <select> 穿 data-table 面板输入同款
   （panelInput 正本在 skins/data-table.tsx），w-auto 交宽度给内容与原生箭头 */
const pageSizeClasses =
  "h-7 w-auto shrink-0 rounded-none border-hair border-border bg-background px-2 text-sm text-foreground shadow-frame motion-frame focus-visible:focus-ring";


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
const boundaryClasses = /* @__PURE__ */ cn(navClasses, "@3xl:hidden");
const boundaryDisabledClasses = /* @__PURE__ */ cn(navDisabledClasses, "@3xl:hidden");


const pageClasses =
  "inline-flex h-control items-center justify-center rounded-sm control-text motion-frame " +
  "cursor-pointer text-foreground px-0 hover:underline underline-offset-4 focus-visible:focus-ring " +
  "w-control text-sm tabular-nums " +
  "[aria-current]:text-primary-independent [aria-current]:font-strong [aria-current]:underline";


const ellipsisClasses =
  "inline-flex size-control min-w-control items-center justify-center text-foreground [&>svg]:size-4";

export function Pagination({ className, classNames, summary, ...props }: PaginationProps) {
  return (
    <PaginationHeadless
      {...props}
      summary={summary}
      className={/* @__PURE__ */ cn(
        /* 密集聚拢（用户定 2026-12-10）：左聚拢不占满表宽 + 28px 密集档五令牌齐压——
           派生令牌（--width-control 等）在 :root 求值后继承，单压 --height-control 只降高度，
           按钮会成 44×28 长方形；齐压才得 28px 正方 */
        "@container flex w-full min-w-0 flex-wrap items-center gap-x-2 gap-y-2 " +
          paginationDenseTokenClasses,
        className,
      )}
      classNames={mergeStateSlots(
        {
          statusBar: statusBarClasses,
          pageSize: pageSizeClasses,
          controls: controlsClasses,
          nav: ({ disabled }) => disabled ? navDisabledClasses : navClasses,
          boundary: ({ disabled }) => disabled ? boundaryDisabledClasses : boundaryClasses,
          pages: pagesClasses,
          page: pageClasses,
          ellipsis: ellipsisClasses,
          summary: summaryClasses,
          pageInput: pageInputClasses,
          pageTotal: pageTotalClasses,
        },
        classNames,
      )}
    />
  );
}
