"use client";
import * as React from "react";
import { Button } from "./button";
import { PopoverContent, usePopoverTrigger, type PopoverAlignX, type PopoverContentProps } from "./popover";

export type EllipsisMode = "popover" | "inline";

export interface EllipsisClassNames {
    root?: string;
    content?: string;
    trigger?: string;
    panel?: string;
    body?: string;
}

export interface EllipsisStyles {
    root?: React.CSSProperties;
    content?: React.CSSProperties;
    trigger?: React.CSSProperties;
    panel?: React.CSSProperties;
    body?: React.CSSProperties;
}

export interface EllipsisProps extends Omit<React.ComponentProps<"span">, "className" | "style" | "children"> {
    children?: React.ReactNode;
    label?: React.ReactNode;
    collapseLabel?: React.ReactNode;
    mode?: EllipsisMode;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    alignX?: PopoverAlignX;
    placement?: PopoverContentProps["placement"];
    className?: string;
    style?: React.CSSProperties;
    classNames?: EllipsisClassNames;
    styles?: EllipsisStyles;
}

export function Ellipsis({ children, label = "View full text", collapseLabel = "Show less", mode = "popover", open, defaultOpen = false, onOpenChange, alignX = "start", placement, className, style, classNames, styles, ...props }: EllipsisProps) {
    const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
    const isControlled = open !== undefined;
    const innerOpen = isControlled ? open : uncontrolledOpen;
    const handleOpenChange = React.useCallback((next: boolean) => {
        if (!isControlled)
            setUncontrolledOpen(next);
        onOpenChange?.(next);
    }, [isControlled, onOpenChange]);
    const { triggerProps, contentProps, anchorName } = usePopoverTrigger({
        open: innerOpen,
        onOpenChange: handleOpenChange,
    });
    const uid = React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "");
    const triggerId = `ellipsis-trigger-${uid}`;
    const panelId = `ellipsis-${uid}`;
    const contentId = `ellipsis-content-${uid}`;
    const contentRef = React.useRef<HTMLSpanElement>(null);
    const [truncated, setTruncated] = React.useState(false);
    const measure = React.useCallback(() => {
        const node = contentRef.current;
        if (!node)
            return;
        setTruncated(node.scrollWidth > node.clientWidth);
    }, []);
    React.useLayoutEffect(() => {
        measure();
    });
    React.useEffect(() => {
        const node = contentRef.current;
        if (!node)
            return;
        const observer = typeof ResizeObserver === "function" ? new ResizeObserver(() => measure()) : null;
        observer?.observe(node);
        let alive = true;
        const fonts = node.ownerDocument.fonts;
        if (fonts && typeof fonts.ready?.then === "function") {
            fonts.ready.then(() => {
                if (alive)
                    measure();
                return undefined;
            });
        }
        return () => {
            alive = false;
            observer?.disconnect();
        };
    }, [measure]);
    const expanded = mode === "inline" && innerOpen;
    const collapsed = !expanded;
    const showTrigger = truncated || innerOpen;
    const triggerLabel = expanded ? collapseLabel : label;
    const handleInlineClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        handleOpenChange(!innerOpen);
    };
    const triggerClassName = classNames?.trigger;
    const triggerStyle = styles?.trigger;
    return (<span {...props} className={[classNames?.root, className].filter(Boolean).join(" ") || undefined} style={{ ...styles?.root, ...style }} data-ellipsis="" data-truncated={truncated || undefined} data-expanded={expanded || undefined} data-collapsed={collapsed ? "" : undefined}>
      <span ref={contentRef} id={mode === "inline" ? contentId : undefined} data-ellipsis-content="" className={classNames?.content} style={styles?.content}>{children}</span>
      {showTrigger ? (mode === "inline" ? (<Button type="button" id={triggerId} aria-expanded={innerOpen} aria-controls={contentId} data-ellipsis-trigger="" onClick={handleInlineClick} className={triggerClassName} style={triggerStyle}>
          {triggerLabel}
        </Button>) : (<Button {...triggerProps} type="button" id={triggerId} aria-haspopup="dialog" aria-expanded={innerOpen} aria-controls={panelId} data-ellipsis-trigger="" className={triggerClassName} style={triggerStyle}>
          {triggerLabel}
        </Button>)) : null}
      {mode === "popover" ? (<PopoverContent {...contentProps} open={innerOpen} onOpenChange={handleOpenChange} alignX={alignX} placement={placement} anchorName={anchorName} id={panelId} aria-labelledby={triggerId} className={classNames?.panel} style={styles?.panel}>
        {innerOpen ? (<div data-ellipsis-body="" className={classNames?.body} style={styles?.body}>{children}</div>) : null}
      </PopoverContent>) : null}
    </span>);
}