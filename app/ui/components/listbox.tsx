"use client";
import * as React from "react";
import { resolveSlotClassName, type SlotClassName } from "../utils/cn";
import { useVirtualScroll } from "../utils/use-virtual-scroll";

// 虚拟滚动行距（px）：固定值、不走令牌、不随密度漂移（凡虚拟滚动，行高一律固定值）；
// 皮肤虚拟行类必须与它一致（skins/listbox.tsx 的 h-[45px]），改行高两处同步。
const DEFAULT_ROW_HEIGHT = 45;
const VIRTUAL_OVERSCAN = 5;
const SCROLL_BOTTOM_THRESHOLD = 16;
export type ListBoxNavigationProps<T> = {
    items: T[];
    highlightIndex?: number | null;
    onHighlightChange?: (index: number | null) => void;
    onSelect?: (item: T, index: number) => void;
    onScrollBottom?: () => void;
    isItemDisabled?: (item: T, index: number) => boolean;
    isSelected?: (item: T, index: number) => boolean;
    onToggleCheck?: (item: T, index: number) => void;
};
export type ListBoxNavigation = {
    rootRef: React.RefObject<HTMLDivElement | null>;
    highlightIndex: number | null;
    setHighlightIndex: React.Dispatch<React.SetStateAction<number | null>>;
    handleKeyDown: (e: React.KeyboardEvent<HTMLElement>) => void;
    handleScroll: (e: React.UIEvent<HTMLElement>) => void;
};
export function stepListBoxIndex(length: number, current: number | null, delta: 1 | -1, isDisabled?: (index: number) => boolean): number | null {
    if (length === 0)
        return null;
    for (let step = 1; step <= length; step++) {
        const index = current === null
            ? delta === 1 ? step - 1 : length - step
            : (current + delta * step + length * 2) % length;
        if (!isDisabled?.(index))
            return index;
    }
    return null;
}
export function useListBoxNavigation<T>({ items, highlightIndex: controlledHighlight, onHighlightChange, onSelect, onScrollBottom, isItemDisabled, isSelected, onToggleCheck }: ListBoxNavigationProps<T>): ListBoxNavigation {
    const rootRef = React.useRef<HTMLDivElement | null>(null);
    const [uncontrolledHighlight, setUncontrolledHighlight] = React.useState<number | null>(null);
    const isControlled = controlledHighlight !== undefined;
    const highlightIndex = isControlled ? controlledHighlight : uncontrolledHighlight;
    const currentRef = React.useRef<number | null>(highlightIndex);
    React.useEffect(() => {
        currentRef.current = highlightIndex;
    }, [highlightIndex]);
    const setHighlightIndex = React.useCallback<React.Dispatch<React.SetStateAction<number | null>>>((next) => {
        const value = typeof next === "function" ? next(currentRef.current) : next;
        currentRef.current = value;
        if (!isControlled)
            setUncontrolledHighlight(value);
        onHighlightChange?.(value);
    }, [isControlled, onHighlightChange]);
    React.useLayoutEffect(() => {
        if (highlightIndex === null)
            return;
        const el = rootRef.current?.querySelector<HTMLElement>("[data-highlighted='true']");
        el?.scrollIntoView?.({ block: "nearest", behavior: "instant" });
    }, [highlightIndex]);
    const moveHighlight = (delta: 1 | -1) => {
        const next = stepListBoxIndex(items.length, highlightIndex, delta, isItemDisabled === undefined
            ? undefined
            : (index) => isItemDisabled(items[index], index));
        if (next !== null)
            setHighlightIndex(next);
    };
    const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
        if (items.length === 0)
            return;
        if (e.key === "ArrowDown") {
            e.preventDefault();
            moveHighlight(1);
        }
        else if (e.key === "ArrowUp") {
            e.preventDefault();
            moveHighlight(-1);
        }
        else if ((e.key === "Enter" || e.key === " ") && highlightIndex !== null) {
            if (highlightIndex >= items.length)
                return;
            e.preventDefault();
            if (isItemDisabled?.(items[highlightIndex], highlightIndex))
                return;
            (typeof isSelected === "function" ? (onToggleCheck ?? onSelect) : onSelect)?.(items[highlightIndex], highlightIndex);
        }
    };
    const handleScroll = (e: React.UIEvent<HTMLElement>) => {
        if (!onScrollBottom)
            return;
        const target = e.currentTarget;
        const threshold = 16;
        if (target.scrollTop + target.clientHeight >= target.scrollHeight - threshold) {
            onScrollBottom();
        }
    };
    return { rootRef, highlightIndex, setHighlightIndex, handleKeyDown, handleScroll };}
export interface ListBoxClassNames {
    viewport?: string;
    item?: SlotClassName;
    groupHeader?: string;
    root?: string;
    empty?: string;
    groups?: string;
}
export interface ListBoxStyles {
    item?: React.CSSProperties;
    groupHeader?: React.CSSProperties;
    root?: React.CSSProperties;
    empty?: React.CSSProperties;
    groups?: React.CSSProperties;
}
export interface ListBoxProps<T> {
    size?: "sm" | "md" | "lg" | "xl";
    id?: string;
    items: T[];
    getKey?: (item: T, index: number) => React.Key;
    getGroup?: (item: T, index: number) => string;
    renderGroupHeader?: (groupName: string) => React.ReactNode;
    renderItem: (item: T, index: number) => React.ReactNode;
    empty?: React.ReactNode;
    highlightIndex?: number | null;
    onHighlightChange?: (index: number | null) => void;
    onSelect?: (item: T, index: number) => void;
    onScrollBottom?: () => void;
    onItemMouseMove?: (item: T, index: number) => void;
    isItemDisabled?: (item: T, index: number) => boolean;
    pointerHighlight?: boolean;
    isSelected?: (item: T, index: number) => boolean;
    onToggleCheck?: (item: T, index: number) => void;
    virtual?: boolean;
    rowHeight?: number;
    visibleCount?: number;
    autoFocus?: boolean;
    "aria-label"?: string;
    className?: string;
    style?: React.CSSProperties;
    classNames?: ListBoxClassNames;
    styles?: ListBoxStyles;
}
const EMPTY_CLASS_NAMES: ListBoxClassNames = {};
const EMPTY_STYLES: ListBoxStyles = {};
function groupItems<T>(items: T[], getGroup: (item: T, index: number) => string) {
    const map = new Map<string, Array<{
        item: T;
        index: number;
    }>>();
    items.forEach((item, index) => {
        const name = getGroup(item, index);
        if (!map.has(name))
            map.set(name, []);
        map.get(name)!.push({ item, index });
    });
    return Array.from(map.entries());
}
function ListBoxView<T>({ size = "lg", id, items, getKey, getGroup, renderGroupHeader, renderItem, empty, highlightIndex, onHighlightChange, onSelect, onScrollBottom, onItemMouseMove, isItemDisabled, isSelected, onToggleCheck, autoFocus, pointerHighlight = true, virtual = false, rowHeight = DEFAULT_ROW_HEIGHT, visibleCount = 5, "aria-label": ariaLabel, className, style, classNames = EMPTY_CLASS_NAMES, styles = EMPTY_STYLES, }: ListBoxProps<T>) {
    const controller = useListBoxNavigation({
        items,
        highlightIndex,
        onHighlightChange,
        onSelect,
        onScrollBottom,
        isItemDisabled,
        isSelected,
        onToggleCheck,
    });
    // 虚拟滚动：按固定行距渲染可见窗口
    const virtualRowCount = virtual ? items.length : 0;
    const containerHeight = visibleCount * rowHeight;
    const virtualizer = useVirtualScroll({
        itemCount: virtualRowCount,
        itemHeight: rowHeight,
        visibleCount,
        overscan: VIRTUAL_OVERSCAN,
        onScroll: virtualRowCount > 0 && onScrollBottom
            ? (top) => {
                if (top + containerHeight >= virtualRowCount * rowHeight - SCROLL_BOTTOM_THRESHOLD)
                    onScrollBottom();
            }
            : undefined,
    });
    const virtualRef = virtualizer.containerProps.ref;
    const { scrollToTop: scrollToVirtualTop } = virtualizer;
    const prevVirtualCountRef = React.useRef(virtualRowCount);
    // 选项数变化时同步滚动位置：收缩（过滤/删除）回顶部让匹配结果从头显示（触底加载只增不减，不受影响），
    // 并把滚动位置 clamp 回合法范围，避免停在窗口外空白
    React.useLayoutEffect(() => {
        if (virtualRowCount === 0) {
            prevVirtualCountRef.current = 0;
            return;
        }
        if (virtualRowCount < prevVirtualCountRef.current)
            scrollToVirtualTop();
        prevVirtualCountRef.current = virtualRowCount;
        const el = virtualRef.current;
        if (!el)
            return;
        const maxScroll = Math.max(0, virtualRowCount * rowHeight - containerHeight);
        if (el.scrollTop > maxScroll)
            el.scrollTop = maxScroll;
    }, [virtualRowCount, rowHeight, containerHeight, virtualRef, scrollToVirtualTop]);
    const setViewportRef = React.useCallback((el: HTMLDivElement | null) => {
        controller.rootRef.current = el;
        virtualRef.current = el;
    }, [controller.rootRef, virtualRef]);
    React.useLayoutEffect(() => {
        if (autoFocus)
            controller.rootRef.current?.focus();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const handleViewportFocus = (e: React.FocusEvent<HTMLDivElement>) => {
        if (controller.highlightIndex !== null)
            return;
        let keyboardFocus = false;
        try {
            keyboardFocus = e.currentTarget.matches(":focus-visible");
        }
        catch {
        }
        if (!keyboardFocus)
            return;
        const first = items.findIndex((item, index) => !isItemDisabled?.(item, index));
        if (first !== -1)
            controller.setHighlightIndex(first);
    };
    const hasGroup = typeof getGroup === "function" && typeof renderGroupHeader === "function";
    const generatedId = React.useId();
    const listBaseId = id ?? generatedId;
    const activeIndex = controller.highlightIndex !== null && controller.highlightIndex >= 0 && controller.highlightIndex < items.length
        ? controller.highlightIndex
        : null;
    const activeDescendant = activeIndex === null || isItemDisabled?.(items[activeIndex], activeIndex)
        ? undefined
        : `${listBaseId}-${activeIndex}`;
    const multiSelectable = typeof isSelected === "function" && typeof onToggleCheck === "function";
    const { scrollToIndex: scrollToVirtualIndex } = virtualizer;
    // 虚拟模式下窗口外的高亮行不在 DOM，用像素数学滚到位；行已在视口内则不动（兼容指针高亮）
    React.useLayoutEffect(() => {
        if (virtualRowCount === 0 || activeIndex === null)
            return;
        const el = virtualRef.current;
        if (!el)
            return;
        const top = activeIndex * rowHeight;
        const viewTop = el.scrollTop;
        if (top >= viewTop && top + rowHeight <= viewTop + containerHeight)
            return;
        scrollToVirtualIndex(activeIndex, top < viewTop ? "start" : "end");
    }, [virtualRowCount, activeIndex, rowHeight, containerHeight, scrollToVirtualIndex, virtualRef]);
    const viewport = (content: React.ReactNode) => (<div ref={setViewportRef} id={listBaseId} data-size={size} role="listbox" aria-multiselectable={multiSelectable || undefined} aria-label={ariaLabel} aria-activedescendant={activeDescendant} tabIndex={0} onKeyDown={controller.handleKeyDown} onFocus={handleViewportFocus} onScroll={virtualRowCount > 0 ? virtualizer.containerProps.onScroll : controller.handleScroll} className={[classNames.viewport, className].filter(Boolean).join(" ") || undefined} style={virtualRowCount > 0 ? { ...style, height: containerHeight } : style}>
      {content}
    </div>);
    const row = (item: T, index: number) => {
        const disabled = isItemDisabled?.(item, index) ?? false;
        const checked = isSelected?.(item, index) ?? false;
        const groupName = hasGroup ? getGroup!(item, index) : "";
        return (<li id={`${listBaseId}-${index}`} key={getKey?.(item, index) ?? index} role="option" aria-selected={typeof isSelected === "function" ? checked : controller.highlightIndex === index} data-selected={typeof isSelected === "function" && checked ? "" : undefined} data-highlighted={controller.highlightIndex === index || undefined} data-disabled={disabled || undefined} aria-disabled={disabled || undefined} data-grouped={groupName || undefined} onClick={disabled ? undefined : () => {
                (typeof isSelected === "function" ? (onToggleCheck ?? onSelect) : onSelect)?.(item, index);
            }} onMouseMove={disabled ? undefined : () => {
                if (pointerHighlight && controller.highlightIndex !== index)
                    controller.setHighlightIndex(index);
                onItemMouseMove?.(item, index);
            }} className={resolveSlotClassName(classNames.item, { disabled })} style={styles.item}>
      {renderItem(item, index)}
    </li>);
    };
    if (items.length === 0 && empty !== undefined) {
        return viewport(<ul role="presentation" className={classNames.root}>
        <li className={classNames.empty}>{empty}</li>
      </ul>);
    }
    if (virtualRowCount > 0) {
        const startIndex = virtualizer.visibleItems.at(0)?.index ?? 0;
        const endIndex = (virtualizer.visibleItems.at(-1)?.index ?? -1) + 1;
        return viewport(<ul role="presentation" className={classNames.root} style={{ paddingTop: startIndex * rowHeight, paddingBottom: (items.length - endIndex) * rowHeight }}>
      {virtualizer.visibleItems.map(({ index }) => row(items[index]!, index))}
        </ul>);
    }
    if (hasGroup) {
        return viewport(<div className={classNames.groups}>
        {groupItems(items, getGroup!).map(([groupName, groupItemsList]) => (<div key={groupName}>
            {groupName ? (<div className={classNames.groupHeader} style={styles.groupHeader}>
              {renderGroupHeader!(groupName)}
            </div>) : null}
            <ul role="presentation" className={classNames.root}>
              {groupItemsList.map(({ item, index }) => row(item, index))}
            </ul>
          </div>))}
      </div>);
    }
    return viewport(<ul role="presentation" className={classNames.root}>
      {items.map((item, index) => row(item, index))}
    </ul>);
}
export function ListBox<T>(props: ListBoxProps<T>) {
    return <ListBoxView {...props}/>;
}
