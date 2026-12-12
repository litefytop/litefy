import { Tree as TreeHeadless } from "../components/tree";
import type { TreeProps } from "../components/tree";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";


const depthEval =
  "[--litefy-indent:calc(var(--spacing)*4_+_var(--spacing)*2*var(--litefy-depth,0))]";

const listClasses = "[--litefy-depth:0] m-0 flex w-full min-w-0 list-none flex-col p-0";

const rowBox =
  "relative isolate flex min-h-control w-full min-w-0 items-center gap-x-2 " +
  "text-start text-sm leading-body font-field no-underline " +
  "focus-visible:focus-ring pe-3 py-2 ps-(--litefy-indent) " + depthEval + " " +
  "before:absolute before:inset-y-1 before:w-0.5 before:rounded-sm " +
  "before:left-[calc(var(--litefy-indent)_-_var(--spacing)*2_+_1px)]";

const rowWash =
  "after:absolute after:inset-y-0 after:right-0 after:-z-10 " +
  "after:left-[calc(var(--litefy-indent)_-_var(--spacing)*2_+_2px)]";

const rowQuietHover =
  "not-data-[active=true]:hover:after:bg-accent " +
  "not-data-[active=true]:hover:text-accent-foreground";

const triggerClasses = /* @__PURE__ */ cn(
  rowBox,
  rowWash,
  "cursor-pointer text-foreground hover:after:bg-accent hover:text-accent-foreground",
);

const itemClasses = /* @__PURE__ */ cn(
  rowBox,
  rowWash,
  "cursor-pointer text-foreground",
  rowQuietHover,
  "data-[active=true]:text-primary data-[active=true]:before:bg-column",
);

const disabledClasses = /* @__PURE__ */ cn(
  rowBox,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);

const rowClassesByState = (normal: string, disabled: string) =>
  ({ disabled: isDisabled }: SlotState) => isDisabled ? disabled : normal;

const treeSlots = {
  trigger: rowClassesByState(triggerClasses, disabledClasses),

  item: rowClassesByState(itemClasses, disabledClasses),
  label:
    "pt-4 pb-1 pe-3 text-xs leading-body control-label text-foreground " +
    `ps-(--litefy-indent) ${depthEval}`,
  group:
    `${listClasses} transition-[visibility] duration-md ease-frame ` +
    "[[data-open=false]_&]:invisible",
  node: "min-w-0",
  clip: "min-w-0",
  branch:
    "relative transition-[grid-template-rows] duration-md ease-frame " +
    "before:absolute before:inset-y-0 before:w-px before:rounded-sm before:bg-track-line " +
    "before:left-[calc(var(--spacing)*4_+_var(--spacing)*2*var(--litefy-depth,0)_+_1px)]",
  icon:
    "inline-flex size-4 shrink-0 items-center justify-center [&_svg]:size-full" +
    " transition-transform duration-md ease-frame" +
    " data-[open=true]:rotate-90",
  labelText: "flex-1 min-w-0 truncate",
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
