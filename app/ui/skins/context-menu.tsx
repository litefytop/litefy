import { ContextMenuHost as ContextMenuHostHeadless, ContextMenu, useContextMenuTrigger } from "../components/context-menu";
import type { ContextMenuClassNames } from "../components/context-menu";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";
import { menuClasses, menuItemButtonClasses } from "./menu";
import { popoverClasses } from "./popover";

export { ContextMenu, useContextMenuTrigger };


const SKIN = {
  content: /* @__PURE__ */ cn(popoverClasses.content, "w-48 p-[calc(var(--radius-md)/2)]"),
  root: menuClasses.root,
  item: menuClasses.item,
  label: menuClasses.label,
  itemButton: (state: SlotState) => menuItemButtonClasses(state),
  sub: menuClasses.sub,
  chevron: menuClasses.chevron,
};

export function ContextMenuHost({
  classNames,
}: {
  classNames?: ContextMenuClassNames;
}) {
  return <ContextMenuHostHeadless classNames={mergeStateSlots(SKIN, classNames)} />;
}
