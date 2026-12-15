"use client";
import * as React from "react";
import { ChevronRightIcon } from "../icons/icon-chevron-right";
import { showFloatingPanel, useFloatingPosition, useMergedPanelRef } from "../utils/floating-position";
import { resolveSlotClassName, type SlotClassName } from "../utils/cn";
type HTMLAttrs<T> = Omit<T, "className"> & {
    [key: `data-${string}`]: string | number | null | undefined | true;
    className?: string;
};
export interface MenuRootProps extends HTMLAttrs<React.ComponentProps<"ul">> {
    className?: string;
}
export function MenuRoot(props: MenuRootProps) {
    return <ul role="menu" {...props}/>;
}
export interface MenuItemProps extends HTMLAttrs<React.ComponentProps<"li">> {
    className?: string;
}
export function MenuItem(props: MenuItemProps) {
    return <li role="none" {...props}/>;
}
export interface MenuLabelProps extends HTMLAttrs<React.ComponentProps<"li">> {
    className?: string;
}
export function MenuLabel(props: MenuLabelProps) {
    return (<li role="group" {...props}/>);
}
export interface MenuHeaderProps extends HTMLAttrs<React.ComponentProps<"li">> {
    className?: string;
}
export function MenuHeader(props: MenuHeaderProps) {
    return <li role="none" data-menu-header {...props}/>;
}
export interface MenuSeparatorProps extends HTMLAttrs<React.ComponentProps<"li">> {
    className?: string;
}
export function MenuSeparator(props: MenuSeparatorProps) {
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-to-interactive-role -- 静态分隔行不可聚焦，li[role="separator"] 是 menu 分隔符的规范 ARIA 写法
    return <li role="separator" {...props}/>;
}
export interface MenuSubContentProps extends HTMLAttrs<React.ComponentProps<"div">> {
    anchorName?: string;
    className?: string;
}
export function MenuSubContent({ anchorName, className, style, ref, ...props }: MenuSubContentProps) {
    const panelRef = useMergedPanelRef<HTMLDivElement>(ref);
    useFloatingPosition(panelRef, anchorName);
    return (<div {...props} ref={panelRef} popover="manual" tabIndex={-1} data-float-anchor={anchorName} data-float-side="right" data-float-align="start" data-float-gap={0} className={className} style={style}/>);
}
function hasContent(node: React.ReactNode): boolean {
    return node !== null && node !== undefined;
}
export type MenuItemConfig = {
    label: React.ReactNode;
    icon?: React.ReactNode;
    shortcut?: React.ReactNode;
    destructive?: boolean;
    disabled?: boolean;
    className?: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    children?: Omit<MenuItemConfig, "children">[];
};
export type MenuGroupConfig = {
    group?: React.ReactNode;
    items: MenuItemConfig[];
};
export type MenuConfig = MenuGroupConfig | MenuItemConfig;
export interface MenuClassNames {
    root?: string;
    header?: string;
    separator?: string;
    item?: string;
    label?: string;
    icon?: string;
    itemText?: string;
    shortcut?: string;
    itemButton?: SlotClassName;
    sub?: string;
    chevron?: string;
}
export interface MenuProps extends Omit<HTMLAttrs<React.ComponentProps<"ul">>, "ref" | "onSelect"> {
    items: MenuConfig[];
    header?: React.ReactNode;
    autoFocus?: boolean;
    onSelect?: (item: MenuItemConfig) => void;
    onEscape?: () => void;
    className?: string;
    style?: React.CSSProperties;
    itemClassName?: SlotClassName;

    classNames?: MenuClassNames;
    styles?: {
        item?: React.CSSProperties;
        label?: React.CSSProperties;
        sub?: React.CSSProperties;
    };
}
interface MenuListProps extends Omit<HTMLAttrs<React.ComponentProps<"ul">>, "ref" | "onSelect"> {
    ref?: React.Ref<HTMLUListElement>;
    items: MenuConfig[];
    header?: React.ReactNode;
    uid: string;
    autoFocus?: boolean;
    className?: string;
    style?: React.CSSProperties;
    itemClassName?: SlotClassName;
    classNames?: Pick<MenuClassNames, "root" | "header" | "separator" | "item" | "label" | "icon" | "itemText" | "shortcut" | "itemButton" | "chevron">;
    styles?: {
        item?: React.CSSProperties;
        label?: React.CSSProperties;
    };
    onSelect?: (item: MenuItemConfig) => void;
    onEscape?: () => void;
    onArrowRight?: (entryId: string, item: MenuItemConfig) => void;
    onArrowLeft?: () => void;
    onItemMouseEnter?: (entryId: string, item: MenuItemConfig) => void;
    onItemMouseLeave?: () => void;
}
function MenuList({ ref, items, header, uid, autoFocus, className, style, itemClassName, classNames, styles, onSelect, onEscape, onArrowRight, onArrowLeft, onItemMouseEnter, onItemMouseLeave, ...props }: MenuListProps) {
    const listRef = React.useRef<HTMLUListElement>(null);
    const [activeEntry, setActiveEntry] = React.useState<string | null>(null);
    React.useImperativeHandle(ref, () => listRef.current as HTMLUListElement, []);
    const entries = React.useMemo<{
        entryId: string;
        item: MenuItemConfig;
    }[]>(() => {
        const list: {
            entryId: string;
            item: MenuItemConfig;
        }[] = [];
        items.forEach((item, idx) => {
            const itemUid = `${uid}-${idx}`;
            if ("items" in item) {
                item.items.forEach((mi, childIdx) => {
                    list.push({ entryId: `${itemUid}-${childIdx}`, item: mi });
                });
            }
            else {
                list.push({ entryId: `${itemUid}-0`, item });
            }
        });
        return list;
    }, [items, uid]);
    const focusEntry = (entryId: string) => {
        const btn = listRef.current?.querySelector<HTMLButtonElement>(`li[data-entry="${entryId}"] > button`);
        if (!btn)
            return;
        btn.focus();
        btn.scrollIntoView({ block: "nearest" });
    };
    const focusFirst = () => {
        const first = entries.find((en) => !en.item.disabled);
        if (first) {
            setActiveEntry(first.entryId);
            focusEntry(first.entryId);
        }
    };
    const focusFirstRef = React.useRef(focusFirst);
    React.useEffect(() => {
        focusFirstRef.current = focusFirst;
    });
    React.useEffect(() => {
        if (!autoFocus)
            return;
        const frame = requestAnimationFrame(() => focusFirstRef.current());
        return () => cancelAnimationFrame(frame);
    }, [autoFocus]);
    const renderItem = (mi: MenuItemConfig, entryId: string) => {
        const hasSub = !!(mi.children && mi.children.length > 0);
        const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
            if (mi.disabled) return;
            mi.onClick?.(e);
            onSelect?.(mi);
        };
        const state = { disabled: mi.disabled ?? false };
        const buttonClassName = resolveSlotClassName(classNames?.itemButton, state);
        const itemOverrideClassName = resolveSlotClassName(itemClassName, state);
        return (<MenuItem key={entryId} data-entry={entryId} data-anchor-name={`--menu-sub-${entryId}`} className={classNames?.item} style={styles?.item} onKeyDown={(e) => {
                const enabled = entries.filter((en) => !en.item.disabled);
                const idx = enabled.findIndex((en) => en.entryId === activeEntry);
                switch (e.key) {
                    case "ArrowDown": {
                        e.preventDefault();
                        const next = enabled[idx + 1] ?? enabled[0];
                        if (next) {
                            setActiveEntry(next.entryId);
                            focusEntry(next.entryId);
                        }
                        break;
                    }
                    case "ArrowUp": {
                        e.preventDefault();
                        const prev = enabled[idx - 1] ?? enabled.at(-1);
                        if (prev) {
                            setActiveEntry(prev.entryId);
                            focusEntry(prev.entryId);
                        }
                        break;
                    }
                    case "ArrowRight": {
                        const current = enabled[idx];
                        if (!onArrowRight || !current)
                            break;
                        e.preventDefault();
                        onArrowRight(current.entryId, current.item);
                        break;
                    }
                    case "ArrowLeft": {
                        if (!onArrowLeft)
                            break;
                        e.preventDefault();
                        onArrowLeft();
                        break;
                    }
                    case "Escape":
                        e.preventDefault();
                        onEscape?.();
                        break;
                }
            }} onMouseEnter={() => {
                if (mi.disabled) return;
                setActiveEntry(entryId);
                onItemMouseEnter?.(entryId, mi);
            }} onMouseLeave={onItemMouseLeave}>
        <button type="button" role="menuitem" disabled={mi.disabled} aria-haspopup={hasSub ? "menu" : undefined} data-has-sub={hasSub || undefined} data-active={activeEntry === entryId || undefined} data-destructive={mi.destructive || undefined} className={[buttonClassName, itemOverrideClassName, mi.className].filter(Boolean).join(" ")} onClick={hasSub ? () => onArrowRight?.(entryId, mi) : handleClick}>
          {hasContent(mi.icon) && <MenuIcon className={classNames?.icon}>{mi.icon}</MenuIcon>}
          <MenuText className={classNames?.itemText}>{mi.label}</MenuText>
          {hasContent(mi.shortcut) && <MenuShortcut className={classNames?.shortcut}>{mi.shortcut}</MenuShortcut>}
          {hasSub && <ChevronRightIcon aria-hidden className={classNames?.chevron}/>}
        </button>
      </MenuItem>);
    };
    const nodes: React.ReactNode[] = [];
    if (hasContent(header)) {
        nodes.push(<MenuHeader key={`${uid}-header`} className={classNames?.header}>
        {header}
      </MenuHeader>);
    }
    items.forEach((item, idx) => {
        const itemUid = `${uid}-${idx}`;
        if ("items" in item) {
            if (nodes.length > 0) {
                nodes.push(<MenuSeparator key={`${itemUid}-sep`} className={classNames?.separator}/>);
            }
            if (hasContent(item.group)) {
                nodes.push(<MenuLabel key={`${itemUid}-label`} className={classNames?.label} style={styles?.label}>
            {item.group}
          </MenuLabel>);
            }
            item.items.forEach((mi, childIdx) => {
                nodes.push(renderItem(mi, `${itemUid}-${childIdx}`));
            });
        }
        else {
            if (hasContent(header) && nodes.length === 1) {
                nodes.push(<MenuSeparator key={`${itemUid}-sep`} className={classNames?.separator}/>);
            }
            nodes.push(renderItem(item, `${itemUid}-0`));
        }
    });
    return (<MenuRoot ref={listRef} {...props} className={[classNames?.root, className].filter(Boolean).join(" ") || undefined} style={style}>
      {nodes}
    </MenuRoot>);
}
export function Menu({ items, header, autoFocus, onSelect, onEscape, className, style, itemClassName, classNames, styles, ...props }: MenuProps) {
    const id = React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "");
    const rootPanelRef = React.useRef<HTMLUListElement>(null);
    const subPanelRef = React.useRef<HTMLDivElement>(null);
    const [hoverSubItem, setHoverSubItem] = React.useState<MenuItemConfig | null>(null);
    const [hoverAnchor, setHoverAnchor] = React.useState<string | null>(null);
    const [subAutoFocus, setSubAutoFocus] = React.useState(false);
    const timerRef = React.useRef<number | null>(null);
    const clearTimer = React.useCallback(() => {
        if (timerRef.current) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    }, []);
    const closeSub = React.useCallback(() => {
        setHoverSubItem(null);
        setHoverAnchor(null);
        setSubAutoFocus(false);
        clearTimer();
    }, [clearTimer]);
    React.useEffect(() => {
        const panel = subPanelRef.current;
        if (!panel)
            return;
        if (hoverSubItem && hoverAnchor) {
            showFloatingPanel(panel);
        }
        else {
            panel.hidePopover();
        }
    }, [hoverSubItem, hoverAnchor]);
    React.useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (rootPanelRef.current?.contains(target))
                return;
            if (subPanelRef.current?.contains(target))
                return;
            closeSub();
        };
        const doc = rootPanelRef.current?.ownerDocument ?? document;
        doc.addEventListener("mousedown", handleClickOutside);
        return () => doc.removeEventListener("mousedown", handleClickOutside);
    }, [closeSub]);
    React.useEffect(() => () => clearTimer(), [clearTimer]);
    const openSub = (entryId: string, item: MenuItemConfig, focus: boolean) => {
        if (item.disabled) return;
        clearTimer();
        setHoverAnchor(`--menu-sub-${entryId}`);
        setHoverSubItem(item);
        setSubAutoFocus(focus);
    };
    const handleItemMouseEnter = (entryId: string, item: MenuItemConfig) => {
        clearTimer();
        if (item.disabled) {
            closeSub();
            return;
        }
        if (!item.children?.length) {
            timerRef.current = window.setTimeout(closeSub, 150);
            return;
        }
        openSub(entryId, item, false);
    };
    const handleItemMouseLeave = () => {
        clearTimer();
        timerRef.current = window.setTimeout(closeSub, 150);
    };
    const handleEscape = () => {
        closeSub();
        onEscape?.();
    };
    const handleArrowLeft = () => {
        const parentEntry = hoverAnchor?.replace("--menu-sub-", "") ?? null;
        closeSub();
        if (!parentEntry)
            return;
        const btn = rootPanelRef.current?.ownerDocument.querySelector<HTMLButtonElement>(`li[data-entry="${parentEntry}"] > button`);
        if (!btn)
            return;
        btn.focus();
        btn.scrollIntoView({ block: "nearest" });
    };
    const handleSelect = onSelect
        ? (item: MenuItemConfig) => {
            closeSub();
            onSelect(item);
        }
        : undefined;
    return (<>
      <MenuList ref={rootPanelRef} {...props} items={items} header={header} uid={`${id}-root`} autoFocus={autoFocus} className={className} style={style} itemClassName={itemClassName} classNames={classNames} styles={{ item: styles?.item, label: styles?.label }} onSelect={handleSelect} onEscape={handleEscape} onArrowRight={(entryId, item) => openSub(entryId, item, true)} onItemMouseEnter={handleItemMouseEnter} onItemMouseLeave={handleItemMouseLeave}/>
      {hoverSubItem && hoverAnchor && !!hoverSubItem.children?.length && (<MenuSubContent ref={subPanelRef} anchorName={hoverAnchor} onMouseEnter={clearTimer} onMouseLeave={handleItemMouseLeave} className={classNames?.sub} style={styles?.sub}>
          <MenuList autoFocus={subAutoFocus} items={hoverSubItem.children} uid={`${id}-sub`} itemClassName={itemClassName} classNames={{ root: classNames?.root, item: classNames?.item, label: classNames?.label, icon: classNames?.icon, itemText: classNames?.itemText, shortcut: classNames?.shortcut, itemButton: classNames?.itemButton, chevron: classNames?.chevron }} styles={{ item: styles?.item, label: styles?.label }} onSelect={handleSelect} onEscape={handleEscape} onArrowLeft={handleArrowLeft} onItemMouseEnter={clearTimer} onItemMouseLeave={handleItemMouseLeave}/>
        </MenuSubContent>)}
    </>);
}
function MenuIcon({ className, children }: {
    className?: string;
    children: React.ReactNode;
}) {
    return <span aria-hidden className={className}>{children}</span>;
}
function MenuText({ className, children }: {
    className?: string;
    children: React.ReactNode;
}) {
    return <span className={className}>{children}</span>;
}
function MenuShortcut({ className, children }: {
    className?: string;
    children: React.ReactNode;
}) {
    return <span className={className}>{children}</span>;
}
