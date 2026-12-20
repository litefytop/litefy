import { Menu as MenuHeadless } from "../components/menu";
import type { MenuProps } from "../components/menu";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";
import { popoverWidthClasses } from "./popover";


const rootClasses = "m-0 p-0 list-none text-foreground";

const itemClasses = "m-0";

const headerClasses = "m-0 p-1";

const separatorClasses = "m-0 border-t-hair border-border";

const labelClasses =
  "m-0 px-3 py-snug text-sm leading-5 font-label tracking-label case-label text-foreground";

const itemButtonBaseClasses =
  "flex w-full items-center gap-2 px-3 py-snug text-sm/5 text-left";
const itemButtonSubClasses =
  "data-has-sub:cursor-default";

const itemButtonFaceClasses = /* @__PURE__ */ cn(
  itemButtonBaseClasses,
  "active:crush",
  itemButtonSubClasses,
  "cursor-pointer " +
    "hover:bg-accent hover:text-accent-fg data-active:bg-accent data-active:text-accent-fg",
);

const itemButtonDestructiveClasses = /* @__PURE__ */ cn(
  "data-destructive:text-destructive-independent data-destructive:hover:text-destructive-independent",
  "data-destructive:data-active:text-destructive-independent",
);

const itemButtonClasses =
  itemButtonFaceClasses + " " + itemButtonDestructiveClasses;

const itemButtonDisabledClasses = /* @__PURE__ */ cn(
  itemButtonBaseClasses,
  itemButtonSubClasses,
  "cursor-not-allowed text-disabled-fg",
);

export const menuItemButtonClasses = ({ disabled }: SlotState) =>
  disabled ? itemButtonDisabledClasses : itemButtonClasses;

const iconClasses =
  "inline-flex size-4 shrink-0 items-center justify-center [&_svg]:size-full";

const itemTextClasses = "flex-1 min-w-0 truncate";

const shortcutClasses = "shrink-0 text-xs leading-5 typo-secondary";

const subClasses = /* @__PURE__ */ cn(
  popoverWidthClasses,
  "rounded-md border-frame border-border bg-popover text-popover-fg shadow-elevated p-[calc(var(--radius-md)/2)]",
);

const chevronClasses = "size-4 shrink-0 text-foreground";


export const menuClasses = {
  root: rootClasses,
  header: headerClasses,
  separator: separatorClasses,
  item: itemClasses,
  label: labelClasses,
  icon: iconClasses,
  itemText: itemTextClasses,
  shortcut: shortcutClasses,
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
        { item: itemClasses, header: headerClasses, separator: separatorClasses, label: labelClasses, icon: iconClasses, itemText: itemTextClasses, shortcut: shortcutClasses, sub: subClasses, chevron: chevronClasses, itemButton: menuItemButtonClasses },
        { ...classNames, root: /* @__PURE__ */ cn(rootClasses, classNames?.root, className) },
      )}
      itemClassName={itemClassName || undefined}
    />
  );
}
