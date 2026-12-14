"use client";
import * as React from "react";
import { Menu, type MenuClassNames, type MenuConfig, type MenuItemConfig } from "./menu";
import type { SlotClassName } from "../utils/cn";
import type { FloatingPlacement } from "../utils/floating-position";
import { Popover } from "./popover";
export interface DropdownMenuProps extends Omit<React.ComponentProps<"button">, "children" | "className" | "style" | "type" | "onSelect"> {
    trigger: React.ReactNode;
    items: MenuConfig[];
    header?: React.ReactNode;
    onSelect?: (item: MenuItemConfig) => void;
    alignX?: "start" | "end" | "center";
    placement?: FloatingPlacement;
    className?: string;
    itemClassName?: SlotClassName;
    classNames?: Pick<MenuClassNames, "root" | "header" | "separator" | "item" | "label" | "icon" | "itemText" | "shortcut" | "itemButton" | "sub" | "chevron"> & {
        content?: string;
        menuRoot?: string;
    };
}
export function DropdownMenu({ trigger, items, header, onSelect, alignX = "center", placement, className, itemClassName, classNames, ...props }: DropdownMenuProps) {
    const [open, setOpen] = React.useState(false);
    return (<Popover {...props} open={open} onOpenChange={setOpen} alignX={alignX} placement={placement} trigger={trigger} classNames={{
            trigger: className,
            content: classNames?.content,
        }}>
      <Menu autoFocus={open} items={items} header={header} itemClassName={itemClassName} onSelect={(item) => {
            onSelect?.(item);
            setOpen(false);
        }} onEscape={() => setOpen(false)} classNames={{ root: classNames?.menuRoot, header: classNames?.header, separator: classNames?.separator, item: classNames?.item, label: classNames?.label, icon: classNames?.icon, itemText: classNames?.itemText, shortcut: classNames?.shortcut, itemButton: classNames?.itemButton, sub: classNames?.sub, chevron: classNames?.chevron }}/>
    </Popover>);
}
