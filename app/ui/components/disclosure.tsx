"use client";
import * as React from "react";
import { ChevronDown } from "./icons";

export interface DisclosureClassNames {
    trigger?: string;
    icon?: string;
    content?: string;
}

export interface DisclosureStyles {
    trigger?: React.CSSProperties;
    icon?: React.CSSProperties;
    content?: React.CSSProperties;
}

export interface DisclosureProps
    extends Omit<React.ComponentProps<"div">, "className" | "style" | "children"> {
    className?: string;
    style?: React.CSSProperties;
    /** 变体：`default`（默认）JS 受控披露；`native` 原生 `<details>` 披露，开合、互斥与键盘由浏览器接管，零 JS。 */
    variant?: "default" | "native";
    disabled?: boolean;
    label?: React.ReactNode | ((open: boolean) => React.ReactNode);
    icon?: React.ReactNode | ((open: boolean) => React.ReactNode);
    /** default 变体：受控开合状态。native 变体：透传原生 `open` 属性。 */
    open?: boolean;
    defaultOpen?: boolean;
    /** default 变体：开合回调。 */
    onOpenChange?: (open: boolean) => void;
    /** native 变体：同名 `name` 的披露件互斥展开，由浏览器原生接管（Chrome 126+ / Safari 17.2+ / Firefox 130+）。 */
    name?: string;
    /** native 变体：监听原生 toggle 事件。 */
    onToggle?: React.ReactEventHandler<HTMLElement>;
    itemKey?: string;
    /** 触发钮位置：`start`（默认）触发在上、内容向下展开；`end` 触发在下、内容向上展开（反向披露）。仅 default 变体。 */
    triggerPlacement?: "start" | "end";
    classNames?: DisclosureClassNames;
    styles?: DisclosureStyles;
    children?: React.ReactNode;
}

export function Disclosure({
    label,
    icon,
    open,
    defaultOpen = false,
    onOpenChange,
    name,
    onToggle,
    itemKey,
    variant = "default",
    triggerPlacement = "start",
    className,
    style,
    classNames,
    styles,
    disabled,
    children,
    ...props
}: DisclosureProps) {
    const id = React.useId();
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
    if (variant === "native") {
        const labelNode = typeof label === "function" ? label(defaultOpen) : label;
        const iconNode = typeof icon === "function" ? icon(defaultOpen) : icon;
        return (
            <details
                {...(props as Omit<React.ComponentProps<"details">, "className" | "style" | "open">)}
                name={name}
                open={open ?? (defaultOpen || undefined)}
                onToggle={onToggle}
                className={className}
                style={style}
                aria-disabled={disabled || props["aria-disabled"]}
                data-disabled={disabled || undefined}
            >
                <summary
                    className={classNames?.trigger}
                    style={styles?.trigger}
                    aria-disabled={disabled || undefined}
                    onClickCapture={disabled ? (event) => event.preventDefault() : undefined}
                >
                    {labelNode}
                    {iconNode !== null && (
                        <span aria-hidden className={classNames?.icon} style={styles?.icon}>
                            {iconNode}
                        </span>
                    )}
                </summary>
                <div className={classNames?.content} style={styles?.content}>{children}</div>
            </details>
        );
    }
    const isControlled = open !== undefined;
    const open$ = isControlled ? open : internalOpen;
    const triggerId = `disclosure-trigger-${itemKey ?? id}`;
    const contentId = `disclosure-content-${itemKey ?? id}`;
    const labelNode = typeof label === "function" ? label(open$) : label;
    const iconNode = typeof icon === "function" ? icon(open$) : icon;
    const content = (
        <div
            id={contentId}
            role="region"
            aria-labelledby={triggerId}
            data-open={open$ || undefined}
            data-placement={triggerPlacement}
            style={{
                display: "grid",
                gridTemplateRows: open$ ? "1fr" : "0fr",
                visibility: open$ ? undefined : "hidden",
                ...styles?.content,
            }}
        >
            <div style={{ overflow: "hidden", minHeight: 0 }}>
                <div className={classNames?.content}>{children}</div>
            </div>
        </div>
    );
    return (
        <div
            {...props}
            className={className}
            style={style}
            data-open={open$ || undefined}
            data-disabled={disabled || undefined}
            aria-disabled={disabled || undefined}
        >
            {triggerPlacement === "end" ? content : null}
            <button
                type="button"
                id={triggerId}
                aria-expanded={open$}
                aria-controls={contentId}
                disabled={disabled}
                className={classNames?.trigger}
                style={styles?.trigger}
                onClick={() => {
                    const next = !open$;
                    if (!isControlled) setInternalOpen(next);
                    onOpenChange?.(next);
                }}
            >
                {labelNode}
                {iconNode ?? (
                    <ChevronDown
                        data-open={open$}
                        data-placement={triggerPlacement}
                        aria-hidden
                        className={classNames?.icon}
                        style={styles?.icon}
                    />
                )}
            </button>
            {triggerPlacement === "start" ? content : null}
        </div>
    );
}
