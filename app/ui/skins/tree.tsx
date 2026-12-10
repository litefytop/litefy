import { Tree as TreeHeadless } from "../components/tree";
import type { TreeProps } from "../components/tree";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";


const depthEval =
  "[--litefy-indent:calc(var(--spacing)_*_4_+_var(--spacing)_*_2_*_var(--litefy-depth,0))]";

const listClasses = "[--litefy-depth:0] m-0 flex w-full min-w-0 list-none flex-col p-0";

const rowClasses =
  "relative isolate flex min-h-control w-full min-w-0 items-center gap-x-2 " +
  "text-start text-sm leading-body font-field no-underline " +
  "focus-visible:focus-ring pe-3 py-2 " +
  "ps-(--litefy-indent) " + depthEval + " " +
  "before:absolute before:inset-y-1 before:w-0.5 before:rounded-sm before:bg-transparent " +
  "before:left-[calc(var(--litefy-indent)_-_var(--spacing)_*_2_+_1px)] " +
  /* Hover wash rides an isolated -z layer starting right of the marker gutter,
     so the subtree track (drawn on the branch, left of this edge) is never
     painted over — same reading as toc, whose rail sits outside the item box.
     Hit area stays the full row; only the wash is inset. */
  "after:absolute after:inset-y-0 after:right-0 after:-z-10 after:bg-transparent " +
  "after:left-[calc(var(--litefy-indent)_-_var(--spacing)_*_2_+_2px)]";

const rowInteractiveClasses = /* @__PURE__ */ cn(
  rowClasses,
  "cursor-pointer text-foreground",
  "hover:after:bg-accent hover:text-accent-foreground",
  /* Activation is the marker + brand text reading (user-set 2026-12-05, same
     as toc): no wrap — the ::before bar turns brand on the active row and the
     text reads primary; hovering the active row stays quiet. */
  "data-[active=true]:text-primary data-[active=true]:hover:text-primary",
  "data-[active=true]:hover:after:bg-transparent",
  "data-[active=true]:before:bg-primary",
);
const rowDisabledClasses = /* @__PURE__ */ cn(
  rowClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);
const rowClassesByState = (normal: string, disabled: string) =>
  ({ disabled: isDisabled }: SlotState) => isDisabled ? disabled : normal;

const treeSlots = {
  trigger: rowClassesByState(rowInteractiveClasses, rowDisabledClasses),

  item: rowClassesByState(rowInteractiveClasses, rowDisabledClasses),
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
    /* Subtree track (user-set 2026-12-10, thinned to 1px same as the toc rail
       line): one faint vertical line per branch container at the child rows'
       marker gutter — the active ::before bar reads as a lit segment riding
       this rail, top level stays line-free.
       Line-shaped track lane reads --track only (no border, no inset). */
    "before:absolute before:inset-y-0 before:w-px before:rounded-sm before:bg-track " +
    "before:left-[calc(var(--spacing)_*_4_+_var(--spacing)_*_2_*_var(--litefy-depth,0)_+_1px)]",
  icon:
    "inline-flex size-4 shrink-0 items-center justify-center [&_svg]:size-full" +
    " data-[open]:transition-transform data-[open]:duration-md data-[open]:ease-frame" +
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
