import { Ellipsis as EllipsisHeadless } from "../components/ellipsis";
import type { EllipsisClassNames, EllipsisProps } from "../components/ellipsis";
import { cn, mergeSlots } from "../utils/cn";
import { buttonTextFaceClasses } from "./button";

const rootClasses =
  "group/ellipsis max-w-full min-w-0 data-[collapsed]:inline-flex data-[collapsed]:items-baseline data-[collapsed]:gap-x-1";

const contentClasses =
  "whitespace-pre-wrap break-words group-data-[collapsed]/ellipsis:min-w-0 group-data-[collapsed]/ellipsis:overflow-hidden group-data-[collapsed]/ellipsis:text-ellipsis group-data-[collapsed]/ellipsis:whitespace-nowrap";

const triggerClasses = /* @__PURE__ */ cn(
  buttonTextFaceClasses,
  "relative shrink-0 px-0 text-inherit text-sm leading-5 underline underline-offset-4 thumb-hit group-data-[expanded]/ellipsis:ml-1",
);

const panelClasses =
  "w-fit min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))] max-h-72 overflow-hidden " +
  "rounded-md border-frame border-border bg-popover text-popover-fg text-sm leading-body shadow-elevated";

const bodyClasses =
  "max-h-[inherit] overflow-y-auto overscroll-contain p-4 whitespace-pre-wrap break-words";

export const ellipsisPartClasses: EllipsisClassNames = {
  root: rootClasses,
  content: contentClasses,
  trigger: triggerClasses,
  panel: panelClasses,
  body: bodyClasses,
};

export function Ellipsis({ classNames, ...props }: EllipsisProps) {
  return (
    <EllipsisHeadless
      {...props}
      classNames={/* @__PURE__ */ mergeSlots(ellipsisPartClasses, classNames)}
    />
  );
}