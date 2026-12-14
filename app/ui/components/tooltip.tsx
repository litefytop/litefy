"use client";
import * as React from "react";
import { showFloatingPanel, useFloatingPosition, useMergedPanelRef } from "../utils/floating-position";
const hideTimers = /* @__PURE__ */ new WeakMap<Element, ReturnType<typeof setTimeout>>();
const focusedIds = /* @__PURE__ */ new Set<string>();
function showTooltip(id: string) {
    const el = document.getElementById(id);
    if (!el || el.matches(":popover-open"))
        return;
    const timer = hideTimers.get(el);
    if (timer)
        clearTimeout(timer);
    showFloatingPanel(el);
}
function scheduleHide(id: string, delay: number) {
    if (focusedIds.has(id))
        return;
    const el = document.getElementById(id);
    if (!el)
        return;
    const timer = hideTimers.get(el);
    if (timer)
        clearTimeout(timer);
    hideTimers.set(el, setTimeout(() => {
        hideTimers.delete(el);
        if (el.isConnected && el.matches(":popover-open")) {
            el.hidePopover();
        }
    }, delay));
}
function cancelHide(id: string) {
    const el = document.getElementById(id);
    if (!el)
        return;
    const timer = hideTimers.get(el);
    if (timer) {
        clearTimeout(timer);
        hideTimers.delete(el);
    }
}
interface TooltipContextValue {
    popoverId?: string;
    anchorName?: string;
    delay?: number;
}
const TooltipContext = /* @__PURE__ */ React.createContext<TooltipContextValue | null>(null);
export interface TooltipWiringOptions {
    popoverId?: string;
    anchorName?: string;
    delay?: number;
}
export function useTooltipWiring({ popoverId, anchorName, delay = 100 }: TooltipWiringOptions) {
    React.useEffect(() => {
        if (!popoverId)
            return;
        return () => {
            focusedIds.delete(popoverId);
        };
    }, [popoverId]);
    return React.useMemo(() => ({
        show: () => {
            if (popoverId)
                showTooltip(popoverId);
        },
        hide: () => {
            if (popoverId)
                scheduleHide(popoverId, delay);
        },
        cancel: () => {
            if (popoverId)
                cancelHide(popoverId);
        },
        focus: () => {
            if (!popoverId)
                return;
            focusedIds.add(popoverId);
            showTooltip(popoverId);
        },
        blur: () => {
            if (!popoverId)
                return;
            focusedIds.delete(popoverId);
            scheduleHide(popoverId, delay);
        },
        anchorProps: anchorName ? { "data-anchor-name": anchorName } : undefined,
    }), [popoverId, anchorName, delay]);
}
export interface TooltipTriggerProps extends Omit<React.ComponentProps<"button">, "className" | "style"> {
    className?: string;
    style?: React.CSSProperties;
    popoverId?: string;
    anchorName?: string;
    delay?: number;
}
export function TooltipTrigger({ className, style, popoverId, anchorName, delay, onPointerEnter, onPointerLeave, onFocus, onBlur, ...props }: TooltipTriggerProps) {
    const ctx = React.useContext(TooltipContext);
    const popoverId$ = popoverId ?? ctx?.popoverId;
    const anchorName$ = anchorName ?? ctx?.anchorName;
    const delay$ = delay ?? ctx?.delay ?? 100;
    const wiring = useTooltipWiring({ popoverId: popoverId$, anchorName: anchorName$, delay: delay$ });
    return (<button {...props} type="button" popoverTarget={popoverId$ || undefined} onPointerEnter={(e) => {
            wiring.show();
            onPointerEnter?.(e);
        }} onPointerLeave={(e) => {
            wiring.hide();
            onPointerLeave?.(e);
        }} onFocus={(e) => {
            wiring.focus();
            onFocus?.(e);
        }} onBlur={(e) => {
            wiring.blur();
            onBlur?.(e);
        }} data-anchor-name={anchorName$ || undefined} style={style} className={className}/>);
}
export interface TooltipContentProps extends Omit<React.ComponentProps<"div">, "className" | "style" | "id"> {
    className?: string;
    style?: React.CSSProperties;
    id?: string;
    anchorName?: string;
    delay?: number;
    [key: `data-${string}`]: string | number | null | undefined | true;
}
export function TooltipContent({ children, className, style, id, anchorName, delay, ref, onPointerEnter, onPointerLeave, ...props }: TooltipContentProps) {
    const ctx = React.useContext(TooltipContext);
    const id$ = id ?? ctx?.popoverId;
    const anchorName$ = anchorName ?? ctx?.anchorName;
    const delay$ = delay ?? ctx?.delay ?? 100;
    const panelRef = useMergedPanelRef<HTMLDivElement>(ref);
    useFloatingPosition(panelRef, anchorName$);
    return (<div ref={panelRef} id={id$} role="tooltip" popover="manual" onPointerEnter={(e) => {
            if (id$)
                cancelHide(id$);
            onPointerEnter?.(e);
        }} onPointerLeave={(e) => {
            if (id$)
                scheduleHide(id$, delay$);
            onPointerLeave?.(e);
        }} data-float-anchor={anchorName$ || undefined} data-float-side="top" data-float-align="center" data-float-gap={4} style={style} {...props} className={className}>
      {children}
    </div>);
}
export interface TooltipProps {
    children?: React.ReactNode;
    delay?: number;
}
export function Tooltip({ children, delay = 100 }: TooltipProps) {
    const id = React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "");
    const value = React.useMemo(() => ({ popoverId: `tooltip-${id}`, anchorName: `--tooltip-${id}`, delay }), [delay, id]);
    return <TooltipContext.Provider value={value}>{children}</TooltipContext.Provider>;
}
