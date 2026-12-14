import { DropdownMenu as DropdownMenuHeadless } from "../components/dropdown-menu";
import type { DropdownMenuProps } from "../components/dropdown-menu";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";
import { popoverClasses, popoverTriggerDisabledClasses } from "./popover";
import { menuClasses, menuItemButtonClasses } from "./menu";


const triggerClassesByState = (disabled: boolean | undefined) =>
  disabled ? popoverTriggerDisabledClasses : popoverClasses.trigger;

export function DropdownMenu({
  className,
  itemClassName,
  classNames,
  disabled,
  ...props
}: DropdownMenuProps) {
  return (
    <DropdownMenuHeadless
      {...props}
      disabled={disabled}
      className={/* @__PURE__ */ cn(triggerClassesByState(disabled), className)}
      itemClassName={itemClassName}
      classNames={{
        ...mergeStateSlots(
          {
            itemButton: (state: SlotState) => menuItemButtonClasses(state),
            item: menuClasses.item,
            header: menuClasses.header,
            separator: menuClasses.separator,
            label: menuClasses.label,
            icon: menuClasses.icon,
            itemText: menuClasses.itemText,
            shortcut: menuClasses.shortcut,
            sub: menuClasses.sub,
            chevron: menuClasses.chevron,
          },
          classNames,
        ),
        content: /* @__PURE__ */ cn(popoverClasses.content, "w-48 p-[calc(var(--radius-md)/2)]", classNames?.content),
        menuRoot: /* @__PURE__ */ cn(menuClasses.root, classNames?.menuRoot),
      }}
    />
  );
}
