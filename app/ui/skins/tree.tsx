import { Tree as TreeHeadless } from "../components/tree";
import type { TreeProps } from "../components/tree";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";


const depthEval =
  "[--litefy-mark:calc(var(--spacing)*2*(1_+_var(--litefy-depth,0)))]";

const indentClasses = "ps-[calc(var(--litefy-mark)_+_var(--spacing)*2)]";

const listClasses = "[--litefy-depth:0] m-0 flex w-full min-w-0 list-none flex-col p-0";

export const treeListBaseClasses = listClasses;

const rowBox =
  "relative isolate flex min-h-control w-full min-w-0 items-center gap-x-2 " +
  "text-start text-sm leading-body font-field no-underline " +
  "focus-visible:focus-ring pe-3 py-2 " + indentClasses + " " + depthEval + " " +
  "before:absolute before:inset-y-1 before:w-0.5 before:rounded-sm " +
  "before:left-(--litefy-mark) before:ml-px";

export const treeRowBoxClasses = rowBox;

const rowWash =
  "after:absolute after:inset-y-0 after:right-0 after:-z-10 " +
  "after:left-(--litefy-mark) after:ml-0.5";

const rowQuietHover =
  "not-data-[active=true]:hover:after:bg-accent " +
  "not-data-[active=true]:hover:text-accent-fg";

const triggerClasses = /* @__PURE__ */ cn(
  rowBox,
  rowWash,
  "cursor-pointer text-foreground hover:after:bg-accent hover:text-accent-fg",
);

const itemClasses = /* @__PURE__ */ cn(
  rowBox,
  rowWash,
  "cursor-pointer text-foreground",
  rowQuietHover,
  "data-[active=true]:text-primary-independent data-[active=true]:before:bg-column",
);

const disabledClasses = /* @__PURE__ */ cn(
  rowBox,
  "cursor-not-allowed bg-disabled text-disabled-fg",
);

const rowClassesByState = (normal: string, disabled: string) =>
  ({ disabled: isDisabled }: SlotState) => isDisabled ? disabled : normal;

export const treeItemRowClasses = itemClasses;
export const treeDisabledRowClasses = disabledClasses;
export const treeRowClassesByState = rowClassesByState;

export const treeLabelRowClasses =
  "pt-4 pb-1 pe-3 text-xs leading-body font-label tracking-label case-label text-foreground " +
  `${indentClasses} ${depthEval}`;
export const treeIconBaseClasses =
  "inline-flex size-4 shrink-0 items-center justify-center [&_svg]:size-full";
export const treeLabelTextClasses = "flex-1 min-w-0 truncate";

const treeSlots = {
  trigger: rowClassesByState(triggerClasses, disabledClasses),

  item: rowClassesByState(itemClasses, disabledClasses),
  label: treeLabelRowClasses,
  group:
    `${listClasses} transition-[visibility] duration-md ease-frame ` +
    "[[data-open=false]_&]:invisible",
  node: "min-w-0",
  clip: "min-w-0",
  branch:
    "relative transition-[grid-template-rows] duration-md ease-frame " +
    "before:absolute before:inset-y-0 before:w-px before:rounded-sm before:bg-track-line " +
    "before:left-[calc(var(--spacing)*2*(2_+_var(--litefy-depth,0))_+_1px)]",
  icon:
    `${treeIconBaseClasses} transition-transform duration-md ease-frame` +
    " data-[open=true]:rotate-90",
  labelText: treeLabelTextClasses,
};

export function Tree({ className, classNames, ...props }: TreeProps) {
  return (
    <TreeHeadless
      {...props}
      className={/* @__PURE__ */ cn(listClasses, className)}
      classNames={mergeStateSlots(treeSlots, classNames)}
    />
  );
}
