import { Tree as TreeHeadless } from "@/ui";
import type { TreeProps } from "@/ui";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";


const depthEval =
  "[--litefy-indent:calc(var(--spacing)_*_4_+_var(--spacing)_*_2_*_var(--litefy-depth,0))]";

const listClasses = "[--litefy-depth:0] m-0 flex w-full min-w-0 list-none flex-col p-0";

const rowClasses =
  "relative flex min-h-control w-full min-w-0 items-center gap-x-2 " +
  "text-start text-sm leading-body font-field no-underline " +
  "focus-visible:focus-ring pe-3 py-2";

const rowInteractiveClasses = cn(
  rowClasses,
  "tree-item cursor-pointer text-foreground",
  "hover:bg-hover hover:text-hover-fg",
);
const rowDisabledClasses = cn(
  rowClasses,
  "tree-item cursor-not-allowed bg-disabled text-disabled-fg",
);
const rowClassesByState = (normal: string, disabled: string) =>
  ({ disabled: isDisabled }: SlotState) => isDisabled ? disabled : normal;

const treeClasses = {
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
    "relative transition-[grid-template-rows] duration-md ease-frame" +
    " before:absolute before:z-10 before:content-[''] before:inset-y-1 before:w-px" +
    " before:bg-border" +
    " before:left-(--litefy-indent) " +
    depthEval,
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
      className={cn(listClasses, className)}
      classNames={mergeStateSlots(treeClasses, classNames)}
    />
  );
}
