import { TreeList as TreeListHeadless } from "../components/tree-list";
import type { TreeListProps } from "../components/tree-list";
import { cn, mergeStateSlots } from "../utils/cn";
import {
  treeDisabledRowClasses,
  treeIconBaseClasses,
  treeItemRowClasses,
  treeLabelRowClasses,
  treeLabelTextClasses,
  treeListBaseClasses,
  treeRowBoxClasses,
  treeRowClassesByState,
} from "./tree";

const treeListHeadingClasses = /* @__PURE__ */ cn(treeRowBoxClasses, "text-foreground");

const treeListSlots = {
  heading: treeRowClassesByState(treeListHeadingClasses, treeDisabledRowClasses),
  item: treeRowClassesByState(treeItemRowClasses, treeDisabledRowClasses),
  label: treeLabelRowClasses,
  group: treeListBaseClasses,
  node: "min-w-0",
  icon: treeIconBaseClasses,
  labelText: treeLabelTextClasses,
};

export function TreeList({ className, classNames, ...props }: TreeListProps) {
  return (
    <TreeListHeadless
      {...props}
      className={/* @__PURE__ */ cn(treeListBaseClasses, className)}
      classNames={mergeStateSlots(treeListSlots, classNames)}
    />
  );
}