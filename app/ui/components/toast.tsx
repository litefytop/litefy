"use client";
import { CircleCheckIcon } from "../icons/icon-circle-check";
import { CircleHelpIcon } from "../icons/icon-circle-help";
import { Loader2Icon } from "../icons/icon-loader2";
import { TriangleAlertIcon } from "../icons/icon-triangle-alert";
import { XIcon } from "../icons/icon-x";
import React, { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { useSpin } from "../utils/use-spin";
import { useMotionPreference } from "../utils/use-motion-preference";
import { getSchemeDurationMs } from "../utils/scheme-duration";
export type ToastType = "success" | "error" | "warning" | "info";
const useIsomorphicLayoutEffect = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;
const EXIT_OFFSET_PX = 6;
export type CloseEvent = {
    type: "auto" | "manual" | "complete";
    id?: string | number;
};
export interface ToastRootProps extends Omit<React.ComponentProps<"div">, "className"> {
    className?: string;
}
export function ToastRoot(props: ToastRootProps) {
    return (<div {...props}/>);
}
export interface ToastIconProps extends Omit<React.ComponentProps<"div">, "className"> {
    className?: string;
}
export function ToastIcon(props: ToastIconProps) {
    return <div {...props}/>;
}
export interface ToastContentProps extends Omit<React.ComponentProps<"div">, "className"> {
    className?: string;
}
export function ToastContent(props: ToastContentProps) {
    return <div {...props}/>;
}
export interface ToastCloseProps extends Omit<React.ComponentProps<"button">, "className" | "type"> {
    className?: string;
}
export function ToastClose({ className, children, ...props }: ToastCloseProps) {
    return (<button aria-label="Dismiss notification" {...props} type="button" className={className}>
      {children ?? <XIcon/>}
    </button>);
}
export type ToastItemProps = Omit<React.ComponentProps<"div">, "className" | "style" | "title" | "content"> & {
    id?: string | number;
    type?: ToastType;
    content?: React.ReactNode;
    icon?: React.ReactNode;
    duration?: number;
    closable?: boolean;

    onClose?: (event: CloseEvent) => void;
    isExpanded?: boolean;
    classNames?: {
        root?: string;
        surface?: string;
        progress?: string;
        icon?: string;
        content?: string;
        close?: string;
    };
    styles?: {
        surface?: React.CSSProperties;
        progress?: React.CSSProperties;
        icon?: React.CSSProperties;
        content?: React.CSSProperties;
        close?: React.CSSProperties;
    };
};
let toastsCounter = 1;
type StoredToast = ToastItemProps & {
    pinned?: boolean;
};
class ToastObserver {
    private toasts: StoredToast[] = [];
    private subscribers: Set<() => void> = new Set();
    subscribe = (subscriber: () => void) => {
        this.subscribers.add(subscriber);
        return () => {
            this.subscribers.delete(subscriber);
        };
    };
    private publish = () => {
        this.subscribers.forEach((subscriber) => subscriber());
    };
    addToast = (toast: ToastItemProps) => {
        const id = toastsCounter++;
        this.toasts = [...this.toasts, { ...toast, id: String(id) }];
        this.publish();
        return id;
    };
    removeToast = (id: string | number) => {
        this.toasts = this.toasts.filter((t) => String(t.id) !== String(id));
        this.publish();
        if (this.toasts.length === 0) {
            toastsCounter = 1;
        }
    };
    updateToast = (id: string | number, patch: Partial<ToastItemProps>) => {
        this.toasts = this.toasts.map((t) => String(t.id) === String(id) ? { ...t, ...patch } : t);
        this.publish();
    };
    togglePinned = (id: string | number) => {
        this.toasts = this.toasts.map((t) => String(t.id) === String(id) ? { ...t, pinned: !t.pinned } : t);
        this.publish();
    };
    getToasts = () => this.toasts;
}
const toastObserver = /* @__PURE__ */ new ToastObserver();
const dismissHandlers = /* @__PURE__ */ new Map<string | number, () => void>();
const removeWithExit = (id: string | number) => {
    const handler = dismissHandlers.get(String(id));
    if (handler) {
        handler();
        return;
    }
    const toast = toastObserver.getToasts().find((t) => String(t.id) === String(id));
    toast?.onClose?.({ type: "manual", id });
    toast?.onClose?.({ type: "complete", id });
    toastObserver.removeToast(id);
};
const emptyToasts: StoredToast[] = [];
const useToastStore = () => {
    return useSyncExternalStore(toastObserver.subscribe, () => toastObserver.getToasts(), () => emptyToasts);
};
function ToastSpinner() {
    const ref = useSpin<SVGSVGElement>();
    return <Loader2Icon ref={ref}/>;
}
const toastIcons: Record<ToastType, React.ReactNode> = {
    success: <CircleCheckIcon/>,
    error: <XIcon/>,
    warning: <TriangleAlertIcon/>,
    info: <CircleHelpIcon/>,
};
const EXIT_DURATION_HOOK = "--duration-lg";
function ToastItem({ isExpanded = false, pinned = false, onTogglePin, id, type, duration, closable, onClose, icon: customIcon, content, classNames, styles, stacked = false, depth = 0, ...restProps }: ToastItemProps & {
    pinned?: boolean;
    onTogglePin?: () => void;
    stacked?: boolean;
    depth?: number;
}) {
    const [isExiting, setIsExiting] = useState(false);
    const paused = isExpanded || pinned;
    const reduceMotion = useMotionPreference().reduced;
    const rootRef = React.useRef<HTMLDivElement>(null);
    const progressRef = React.useRef<HTMLSpanElement>(null);
    const progressAnimationRef = React.useRef<Animation | null>(null);
    const exitingRef = React.useRef(false);
    const remainingRef = React.useRef<number | undefined>(undefined);
    const handleDismiss = useCallback((closeType: "auto" | "manual" = "manual") => {
        if (exitingRef.current)
            return;
        exitingRef.current = true;
        setIsExiting(true);
        onClose?.({ type: closeType, id });
        const el = rootRef.current;
        const exitMs = el ? getSchemeDurationMs(el, EXIT_DURATION_HOOK) : 0;
        if (el && exitMs > 0) {
            el.animate([
                { opacity: "1", transform: "translateY(0px)" },
                { opacity: "0", transform: `translateY(${-EXIT_OFFSET_PX}px)` },
            ], { duration: exitMs, easing: "ease-out", fill: "forwards" });
        }
        setTimeout(() => {
            onClose?.({ type: "complete", id });
            toastObserver.removeToast(id!);
        }, exitMs);
    }, [id, onClose]);
    useEffect(() => {
        const d = duration ?? 3000;
        if (d === Infinity || paused) {
            return;
        }
        if (remainingRef.current === undefined) {
            remainingRef.current = d;
        }
        const remaining = remainingRef.current;
        const startedAt = Date.now();
        const timer = setTimeout(() => {
            handleDismiss("auto");
        }, remaining);
        const bar = progressRef.current;
        progressAnimationRef.current?.cancel();
        progressAnimationRef.current = null;
        if (bar && !reduceMotion && remaining > 0 && typeof bar.animate === "function") {
            progressAnimationRef.current = bar.animate([
                { transform: `scaleX(${Math.min(1, remaining / d)})` },
                { transform: "scaleX(0)" },
            ], { duration: remaining, easing: "linear", fill: "forwards" });
        }
        return () => {
            remainingRef.current = Math.max(0, remaining - (Date.now() - startedAt));
            clearTimeout(timer);
            progressAnimationRef.current?.pause();
        };
    }, [handleDismiss, paused, duration, reduceMotion]);
    useEffect(() => {
        if (!reduceMotion)
            return;
        progressAnimationRef.current?.cancel();
        progressAnimationRef.current = null;
    }, [reduceMotion]);
    useEffect(() => {
        if (id === undefined)
            return;
        dismissHandlers.set(id, () => handleDismiss("manual"));
        return () => {
            dismissHandlers.delete(id);
        };
    }, [handleDismiss, id]);
    const icon = customIcon ?? toastIcons[type || "success"];
    const hasTimer = duration !== Infinity;
    return (<ToastRoot {...restProps} ref={rootRef} role="status" tabIndex={restProps.tabIndex ?? 0} data-toast-id={id} data-type={type} data-expanded={isExpanded} data-stacked={stacked || undefined} data-depth={depth || undefined} data-tapped={pinned || undefined} data-exiting={isExiting} onClick={(event) => {
        restProps.onClick?.(event);
        if (event.defaultPrevented)
            return;
        onTogglePin?.();
    }} onKeyDown={(event) => {
        restProps.onKeyDown?.(event);
        if (event.defaultPrevented || event.target !== event.currentTarget)
            return;
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onTogglePin?.();
        }
    }} className={classNames?.root}>
      <span aria-hidden data-surface="" data-type={type} className={classNames?.surface} style={styles?.surface}/>
      {hasTimer && (<span aria-hidden data-progress="" ref={progressRef} className={classNames?.progress} style={styles?.progress}/>)}
      {icon && (<ToastIcon data-type={type} className={classNames?.icon} style={styles?.icon}>
          {icon}
        </ToastIcon>)}
      <ToastContent className={classNames?.content} style={styles?.content}>
        {content}
      </ToastContent>
      {closable && (<ToastClose className={classNames?.close} style={styles?.close} onClick={(e) => {
                e.stopPropagation();
                handleDismiss("manual");
            }}/>)}
    </ToastRoot>);
}
export interface ToastContainerProps extends Omit<React.ComponentProps<"div">, "className"> {
    visibleToasts?: number;

    className?: string;
}
let hostOwnerId: symbol | null = null;
const hostListeners = /* @__PURE__ */ new Set<() => void>();
function claimHost(id: symbol) {
    if (hostOwnerId === null) {
        hostOwnerId = id;
        hostListeners.forEach((listener) => listener());
    }
}
function releaseHost(id: symbol) {
    if (hostOwnerId === id) {
        hostOwnerId = null;
        hostListeners.forEach((listener) => listener());
    }
}
function useHostClaim() {
    const idRef = React.useRef(Symbol("toaster-host"));
    const [isHost, setIsHost] = React.useState(false);
    React.useEffect(() => {
        const id = idRef.current;
        claimHost(id);
        const sync = () => setIsHost(hostOwnerId === id);
        sync();
        hostListeners.add(sync);
        return () => {
            releaseHost(id);
            hostListeners.delete(sync);
        };
    }, []);
    return isHost;
}
function ToastContainer({ visibleToasts = 3, className, ...props }: ToastContainerProps) {
    const isHost = useHostClaim();
    const toasts = useToastStore();
    const [isExpanded, setIsExpanded] = useState(false);
    const [expandedTimeout, setExpandedTimeout] = useState<NodeJS.Timeout | null>(null);
    const prevCount = React.useRef(0);
    const viewportRef = React.useRef<HTMLElement>(null);
    const prevRects = React.useRef(new Map<string, number>());
    const visibleStart = Math.max(0, toasts.length - visibleToasts);
    const filteredToasts = toasts.filter((toast, index) => index >= visibleStart || Boolean(toast.pinned)).toReversed();
    const toastKey = filteredToasts.map((toast) => `${toast.id}${toast.pinned ? "*" : ""}`).join("|");
    useIsomorphicLayoutEffect(() => {
        const viewport = viewportRef.current;
        if (!viewport)
            return;
        const reflowMs = getSchemeDurationMs(viewport, EXIT_DURATION_HOOK);
        const next = new Map<string, number>();
        viewport.querySelectorAll<HTMLElement>("[data-toast-id]").forEach((node) => {
            const key = node.dataset.toastId;
            if (!key || node.dataset.exiting === "true")
                return;
            const top = node.offsetTop;
            next.set(key, top);
            const prev = prevRects.current.get(key);
            if (prev === undefined || reflowMs === 0)
                return;
            const dy = prev - top;
            if (Math.abs(dy) < 0.5)
                return;
            node.animate([
                { transform: `translateY(${dy}px)` },
                { transform: "translateY(0px)" },
            ], { duration: reflowMs, easing: "ease-out" });
        });
        prevRects.current = next;
    }, [toastKey, isExpanded]);
    React.useEffect(() => {
        const el = viewportRef.current;
        if (!el || filteredToasts.length === 0)
            return;
        if (typeof el.showPopover === "function") {
            try {
                el.showPopover();
            }
            catch {
            }
        }
    }, [filteredToasts.length]);
    React.useEffect(() => {
        if (toasts.length > prevCount.current) {
            setIsExpanded(false);
            setExpandedTimeout((current) => {
                if (current)
                    clearTimeout(current);
                return null;
            });
        }
        prevCount.current = toasts.length;
    }, [toasts.length]);
    const handleMouseEnter = () => {
        if (expandedTimeout) {
            clearTimeout(expandedTimeout);
            setExpandedTimeout(null);
        }
        setIsExpanded(true);
    };
    const handleMouseLeave = () => {
        const timeout = setTimeout(() => {
            setIsExpanded(false);
        }, 100);
        setExpandedTimeout(timeout);
    };
    const handleFocus = () => {
        if (expandedTimeout) {
            clearTimeout(expandedTimeout);
            setExpandedTimeout(null);
        }
        setIsExpanded(true);
    };
    const handleBlur = () => {
        if (expandedTimeout) {
            clearTimeout(expandedTimeout);
            setExpandedTimeout(null);
        }
        setIsExpanded(false);
    };
    if (!isHost || filteredToasts.length === 0) {
        return null;
    }
    let stackDepth = 0;
    return (<section aria-label="Notifications" {...props} ref={viewportRef} popover="manual" tabIndex={0} data-expanded={isExpanded} className={className} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} onFocus={handleFocus} onBlur={handleBlur}>
      {filteredToasts.map((toast) => {
            const id = String(toast.id);
            const pinned = Boolean(toast.pinned);
            const depth = pinned ? 0 : stackDepth++;
            return (<ToastItem key={toast.id} {...toast} isExpanded={isExpanded} pinned={pinned} onTogglePin={() => toastObserver.togglePinned(id)} stacked={!isExpanded && !pinned && depth > 0} depth={depth}/>);
        })}
    </section>);
}
type ToastMethod = (options: ToastItemProps) => string | number;
const toastMethods = /* @__PURE__ */ Object.fromEntries((["success", "error", "warning", "info"] as ToastType[]).map((type) => [
    type,
    (options: ToastItemProps) => toastObserver.addToast({ ...options, type }),
])) as Record<ToastType, ToastMethod>;
const Toaster = /* @__PURE__ */ Object.assign(ToastContainer, toastMethods, {
    dismiss: (id?: string | number) => {
        if (id !== undefined) {
            removeWithExit(id);
            return;
        }
        const toasts = toastObserver.getToasts();
        toasts.forEach((t) => {
            if (t.id !== undefined) {
                removeWithExit(t.id);
            }
        });
    },
    promise,
});
type PromiseData<T> = {
    loading: React.ReactNode;

    classNames?: ToastItemProps["classNames"];
    success: React.ReactNode | ((data: T) => React.ReactNode);
    error: React.ReactNode | ((error: unknown) => React.ReactNode);
};
function promise<T>(task: () => Promise<T>, data: PromiseData<T>) {
    const id = toastObserver.addToast({
        content: data.loading,
        icon: <ToastSpinner/>,
        duration: Infinity,
        classNames: data.classNames,
    });
    task()
        .then((response) => {
        const message = typeof data.success === "function" ? data.success(response) : data.success;
        toastObserver.updateToast(id, { content: message, type: "success", icon: undefined, duration: undefined });
        return undefined;
    })
        .catch((error) => {
        const message = typeof data.error === "function" ? data.error(error) : data.error;
        toastObserver.updateToast(id, { content: message, type: "error", icon: undefined, duration: undefined });
    });
}
export { Toaster };
