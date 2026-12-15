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
    /** 原生互斥分组名：同名披露件组成手风琴组，同一时间最多展开一项（可全部收起），由浏览器接管（Chrome 126+ / Safari 17.2+ / Firefox 130+） */
    name?: string;
    disabled?: boolean;
    label?: React.ReactNode | ((open: boolean) => React.ReactNode);
    /** 展开收起图标；缺省渲染 `ChevronDown`（随原生 open 态旋转），传 `null` 不渲染图标 */
    icon?: React.ReactNode | ((open: boolean) => React.ReactNode) | null;
    /** 初始展开状态（非受控），映射原生 `open` 属性；开合状态由 DOM 接管，不支持受控 */
    defaultOpen?: boolean;
    /** 开合通知回调：仅监听原生 toggle 事件，无法反向控制状态 */
    onOpenChange?: (open: boolean) => void;
    /** 监听原生 toggle 事件 */
    onToggle?: React.ReactEventHandler<HTMLDetailsElement>;
    /** 内容展开方向：`down`（默认）内容在触发器下方展开；`up` 内容在触发器上方展开——骨架仅输出 `data-direction`，视觉翻转由皮肤以 `flex-col-reverse` 完成（原生 details 会把首个 summary 渲染在盒子顶部，DOM 重排无法翻转视觉顺序） */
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
    /** 手风琴模式：组内每项挂同一原生 `name`，同一时间最多展开一项（可全部收起）；默认各项独立展开 */
    accordion?: boolean;
    /** 初始展开项（非受控）；item 级 `defaultOpen` 优先 */
    defaultActiveKeys?: string[];
    /** 组级内容展开方向；item 级 `direction` 可覆盖 */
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
