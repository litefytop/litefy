"use client";
import * as React from "react";
import { ChevronDownIcon } from "../icons/icon-chevron-down";
import { CollapseRoot } from "./collapse";
import type { CollapseRootProps } from "./collapse";

export interface DisclosureClassNames {
    trigger?: string;
    icon?: string;
    panel?: string;
    body?: string;
}

export interface DisclosureStyles {
    trigger?: React.CSSProperties;
    icon?: React.CSSProperties;
    panel?: React.CSSProperties;
    body?: React.CSSProperties;
}

export interface DisclosureProps
    extends Omit<React.ComponentProps<"details">, "className" | "style" | "open"> {
    className?: string;
    style?: React.CSSProperties;
    name?: string;
    disabled?: boolean;
    label?: React.ReactNode | ((open: boolean) => React.ReactNode);
    icon?: React.ReactNode | ((open: boolean) => React.ReactNode) | null;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    onToggle?: React.ReactEventHandler<HTMLDetailsElement>;
    direction?: "up" | "down";
    itemKey?: string;
    classNames?: DisclosureClassNames;
    styles?: DisclosureStyles;
    children?: React.ReactNode;
}

export function Disclosure({
    label,
    icon,
    defaultOpen = false,
    onOpenChange,
    onToggle,
    name,
    itemKey,
    direction = "down",
    className,
    style,
    classNames,
    styles,
    disabled,
    children,
    ...props
}: DisclosureProps) {
    const id = React.useId();
    const [open, setOpen] = React.useState(defaultOpen);
    const handleToggle = (event: React.SyntheticEvent<HTMLDetailsElement>) => {
        const next = event.currentTarget.open;
        setOpen(next);
        onOpenChange?.(next);
        onToggle?.(event);
    };
    const triggerId = `disclosure-trigger-${itemKey ?? id}`;
    const panelId = `disclosure-panel-${itemKey ?? id}`;
    const labelNode = typeof label === "function" ? label(open) : label;
    const iconNode = icon === null ? null : typeof icon === "function" ? icon(open) : icon;
    const panel = (
        <div
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            className={classNames?.panel}
            style={styles?.panel}
        >
            <div className={classNames?.body} style={styles?.body}>{children}</div>
        </div>
    );
    return (
        <details
            {...props}
            name={name}
            open={defaultOpen || undefined}
            onToggle={handleToggle}
            className={className}
            style={style}
            data-direction={direction}
            data-open={open || undefined}
            aria-disabled={disabled || props["aria-disabled"]}
            data-disabled={disabled || undefined}
        >
            <summary
                id={triggerId}
                className={classNames?.trigger}
                style={styles?.trigger}
                aria-disabled={disabled || undefined}
                onClickCapture={disabled ? (event) => event.preventDefault() : undefined}
            >
                {labelNode}
                {iconNode !== null && (
                    <span aria-hidden className={classNames?.icon} style={styles?.icon}>
                        {iconNode ?? <ChevronDownIcon />}
                    </span>
                )}
            </summary>
            {panel}
        </details>
    );
}

export interface DisclosureItemConfig extends Omit<DisclosureProps, "children" | "itemKey" | "name"> {
    panel: React.ReactNode;
    itemKey: string;
}

export interface DisclosureGroupCommon {
    className?: string;
    classNames?: DisclosureClassNames;
    styles?: DisclosureStyles;
    icon?: React.ReactNode | ((open: boolean) => React.ReactNode);
}

export interface DisclosureGroupProps extends CollapseRootProps {
    items: DisclosureItemConfig[];
    disabled?: boolean;
    common?: DisclosureGroupCommon;
    accordion?: boolean;
    defaultActiveKeys?: string[];
    direction?: "up" | "down";
}

export function DisclosureGroup({
    items,
    accordion = false,
    defaultActiveKeys,
    common,
    direction,
    disabled,
    ...props
}: DisclosureGroupProps) {
    const autoName = React.useId();
    const initialOpen = new Set(defaultActiveKeys ?? []);
    return (
        <CollapseRoot {...props} aria-disabled={disabled || props["aria-disabled"]} data-disabled={disabled || undefined}>
            {items.map(({ panel, ...cfg }) => {
                return (
                    <Disclosure
                        key={cfg.itemKey}
                        {...cfg}
                        name={accordion ? `disclosure-group-${autoName}` : undefined}
                        disabled={disabled || cfg.disabled}
                        direction={cfg.direction ?? direction}
                        defaultOpen={cfg.defaultOpen ?? initialOpen.has(cfg.itemKey)}
                        className={cfg.className ?? common?.className}
                        classNames={{
                            trigger: cfg.classNames?.trigger ?? common?.classNames?.trigger,
                            icon: cfg.classNames?.icon ?? common?.classNames?.icon,
                            panel: cfg.classNames?.panel ?? common?.classNames?.panel,
                            body: cfg.classNames?.body ?? common?.classNames?.body,
                        }}
                        styles={{
                            trigger: cfg.styles?.trigger ?? common?.styles?.trigger,
                            icon: cfg.styles?.icon ?? common?.styles?.icon,
                            panel: cfg.styles?.panel ?? common?.styles?.panel,
                            body: cfg.styles?.body ?? common?.styles?.body,
                        }}
                        icon={cfg.icon ?? common?.icon}
                    >
                        {panel}
                    </Disclosure>
                );
            })}
        </CollapseRoot>
    );
}
