import { Menu as MenuHeadless } from "../components/menu";
import type { MenuProps } from "../components/menu";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";
import { popoverWidthClasses } from "./popover";


const rootClasses = "m-0 p-0 list-none text-foreground";

// 分隔线只画在组边界（组标签上方），组内条目之间不加线，保证「同组无线、跨组有线」的层级可读性
const itemClasses = "m-0";

const labelClasses =
  "m-0 not-first:border-t-hair not-first:border-border " +
  "px-3 py-snug text-sm leading-5 control-label text-foreground";

const itemButtonBaseClasses =
  "block w-full text-left px-3 py-snug text-sm/5 not-data-has-sub:truncate";
const itemButtonSubClasses =
  "data-has-sub:flex data-has-sub:items-center data-has-sub:justify-between";

const itemButtonClasses = /* @__PURE__ */ cn(
  itemButtonBaseClasses,
  "active:crush",
  itemButtonSubClasses,
  "cursor-pointer data-has-sub:cursor-default " +
    "hover:bg-accent hover:text-accent-foreground data-active:bg-accent data-active:text-accent-foreground",
);

const itemButtonDisabledClasses = /* @__PURE__ */ cn(
  itemButtonBaseClasses,
  itemButtonSubClasses,
  "cursor-not-allowed text-disabled-foreground",
);

export const menuItemButtonClasses = ({ disabled }: SlotState) =>
  disabled ? itemButtonDisabledClasses : itemButtonClasses;

const subClasses = /* @__PURE__ */ cn(
  popoverWidthClasses,
  "rounded-md border-frame border-border bg-popover text-popover-foreground shadow-elevated p-[calc(var(--radius-md)/2)]",
);

const chevronClasses = "size-4 shrink-0 text-foreground";


export const menuClasses = {
  root: rootClasses,
  item: itemClasses,
  label: labelClasses,
  itemButton: itemButtonClasses,
  sub: subClasses,
  chevron: chevronClasses,
};

export function Menu({
  className,
  classNames,
  itemClassName,
  ...props
}: MenuProps) {
  return (
    <MenuHeadless
      {...props}
      classNames={mergeStateSlots(
        { item: itemClasses, label: labelClasses, sub: subClasses, chevron: chevronClasses, itemButton: menuItemButtonClasses },
        { ...classNames, root: /* @__PURE__ */ cn(rootClasses, classNames?.root, className) },
      )}
      itemClassName={itemClassName || undefined}
    />
  );
}
