"use client";
import * as React from "react";
import { ListBox, type ListBoxClassNames } from "./listbox";
import { Field } from "./field";
import { useFloatingPanel } from "../utils/use-floating-panel";
import { useFloatingPosition, useMergedPanelRef } from "../utils/floating-position";
import { useCombobox } from "../utils/use-combobox";
import { useRemotePagination } from "../utils/use-remote-pagination";
export type ComboboxFetcher = (params: {
    page: number;
    size: number;
    keyword: string;
}) => Promise<{
    list: string[];
    total: number;
}>;
export interface ComboboxProps extends Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "onChange" | "className" | "list"> {
    options?: string[];
    fetcher?: ComboboxFetcher;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    onCommit?: (value: string) => void;
    invalid?: boolean;
    empty?: React.ReactNode;
    pageSize?: number;
    debounceMs?: number;
    leading?: React.ReactNode;
    trailing?: React.ReactNode;
    /** 浮动标签：空值时的唯一文案（不提供 placeholder，与字段控件同律）。 */
    label?: React.ReactNode;
    className?: string;
    classNames?: {
        panel?: string;
        item?: string;
        input?: string;
        leading?: string;
        trailing?: string;
        label?: string;
        list?: ListBoxClassNames;
        footer?: string;
        hint?: string;
        hintKey?: string;
    };
    styles?: {
        panel?: React.CSSProperties;
        item?: React.CSSProperties;
        leading?: React.CSSProperties;
    };
}
export function Combobox({ options, fetcher, value: controlledValue, defaultValue = "", onValueChange, onCommit, invalid, empty, pageSize = 20, debounceMs = 300, leading, trailing, label, onCompositionStart: onCompositionStartProp, onCompositionEnd: onCompositionEndProp, onKeyDown: onKeyDownProp, className, classNames, styles, ...props }: ComboboxProps) {
    const isControlled = controlledValue !== undefined;
    const [uncontrolledValue, setValue] = React.useState(defaultValue);
    const [open, setOpen] = React.useState(false);
    const value = isControlled ? controlledValue : uncontrolledValue;
    const noopFetcher = React.useCallback<ComboboxFetcher>(() => Promise.resolve({ list: [], total: 0 }), []);
    const remote = useRemotePagination({
        fetcher: fetcher ?? noopFetcher,
        debounceMs,
        pageSize,
    });
    const fetcherRef = React.useRef(fetcher);
    React.useEffect(() => {
        fetcherRef.current = fetcher;
    });
    const composingRef = React.useRef(false);
    const latestRef = React.useRef(defaultValue);
    const initialSearch = remote.search;
    React.useEffect(() => {
        if (fetcherRef.current)
            initialSearch("");
    }, [initialSearch]);
    const normalizedOptions = React.useMemo(() => {
        if (!options)
            return [];
        return options.map((option) => [option, option.replaceAll(/\s+/gu, "").toLowerCase()]);
    }, [options]);
    const localItems = React.useMemo(() => {
        if (!options)
            return [];
        const keyword = value.replaceAll(/\s+/gu, "").toLowerCase();
        if (!keyword)
            return options;
        return normalizedOptions
            .filter(([, normalized]) => normalized.includes(keyword))
            .map(([option]) => option);
    }, [normalizedOptions, options, value]);
    const items = fetcher ? remote.data : localItems;
    const { highlightIndex, setHighlightIndex, handleKeyDown, reset } = useCombobox({
        open,
        items,
        onSelect: (item) => commit(item),
    });
    function commit(item: string) {
        if (!isControlled)
            setValue(item);
        latestRef.current = item;
        onValueChange?.(item);
        onCommit?.(item);
        setOpen(false);
        reset();
    }
    const handleOpenChange = (next: boolean) => {
        setOpen(next);
        if (!next)
            reset();
    };
    const emptyNode = empty ?? (fetcher && remote.loading ? "Loading..." : "No data");
    return (<Picker {...props} label={label} open={open} onOpenChange={handleOpenChange} value={value} onValueChange={(next) => {
            latestRef.current = next;
            if (!isControlled)
                setValue(next);
            if (composingRef.current)
                return;
            onValueChange?.(next);
            reset();
            if (fetcher)
                remote.search(next);
        }} onCompositionStart={(e) => {
            composingRef.current = true;
            onCompositionStartProp?.(e);
        }} onCompositionEnd={(e) => {
            if (composingRef.current) {
                composingRef.current = false;
                const finalText = latestRef.current;
                if (!isControlled)
                    setValue(finalText);
                reset();
                if (fetcher)
                    remote.search(finalText);
                onValueChange?.(finalText);
            }
            onCompositionEndProp?.(e);
        }} aria-invalid={invalid || undefined} leading={leading} trailing={trailing} onKeyDown={(e) => {
            onKeyDownProp?.(e);
            if (!e.defaultPrevented)
                handleKeyDown(e);
        }} className={className} classNames={{ leading: classNames?.leading, input: classNames?.input, trailing: classNames?.trailing, label: classNames?.label, popover: classNames?.panel }} styles={{ leading: styles?.leading, popover: styles?.panel }}>
      <ListBox highlightIndex={highlightIndex} onHighlightChange={setHighlightIndex} items={items} renderItem={(item) => item} getKey={(item, index) => `${item}-${index}`} empty={emptyNode} onSelect={commit} onScrollBottom={fetcher
            ? () => {
                if (remote.hasMore && !remote.loading)
                    remote.loadMore();
            }
            : undefined} className={classNames?.list?.viewport} classNames={{ ...classNames?.list, item: classNames?.item ?? classNames?.list?.item }} styles={{ item: styles?.item }}/>
      <div data-hint-footer="" aria-hidden className={classNames?.footer}>
        <span data-hint="" className={classNames?.hint}>
          <kbd data-hint-key="" className={classNames?.hintKey}>↑</kbd>
          <kbd data-hint-key="" className={classNames?.hintKey}>↓</kbd>
          <span>Move</span>
        </span>
        <span data-hint="" className={classNames?.hint}>
          <kbd data-hint-key="" className={classNames?.hintKey}>↵</kbd>
          <span>Select</span>
        </span>
        <span data-hint="" className={classNames?.hint}>
          <kbd data-hint-key="" className={classNames?.hintKey}>esc</kbd>
          <span>Close</span>
        </span>
      </div>
    </Picker>);
}

/* Picker 家族（用户定 2026-12-15：picker 没有独立文档页，与它唯一的消费者 combobox 合并为一个文件） */
export interface PickerRootProps extends Omit<React.ComponentProps<"div">, "className"> {
    className?: string;
    anchorName?: string;
}
export function PickerRoot({ className, anchorName, ...props }: PickerRootProps) {
    return <div {...props} data-anchor-name={anchorName} className={className}/>;
}
export interface PickerInputProps extends Omit<React.ComponentProps<"input">, "className"> {
    className?: string;
}
export function PickerInput({ "aria-expanded": ariaExpanded = false, "aria-controls": ariaControls, ...props }: PickerInputProps) {
    const autoId = React.useId();
    const id = props.id ?? autoId;
    return (<input role="combobox" {...props} aria-expanded={ariaExpanded} aria-controls={ariaControls} id={id}/>);
}
export interface PickerContentProps extends Omit<React.ComponentProps<"div">, "className"> {
    className?: string;
    anchorName?: string;
    /** 下拉列表需要跟随锚点宽度；日历等自有尺寸的面板应传 false，避免被窄字段压缩。 */
    matchWidth?: boolean;
}
export function PickerContent({ className, anchorName, matchWidth = true, ref, ...props }: PickerContentProps) {
    const panelRef = useMergedPanelRef<HTMLDivElement>(ref);
    useFloatingPosition(panelRef, anchorName);
    return (<div ref={panelRef} popover="manual" role="dialog" tabIndex={-1} {...props} data-float-anchor={anchorName} data-float-side="bottom" data-float-align="center" data-float-gap={4} data-float-match-width={matchWidth && anchorName ? "true" : undefined} className={className}/>);
}
export interface PickerClassNames {
    input?: string;
    leading?: string;
    trailing?: string;
    label?: string;
    popover?: string;
}
export interface PickerStyles {
    input?: React.CSSProperties;
    leading?: React.CSSProperties;
    trailing?: React.CSSProperties;
    popover?: React.CSSProperties;
}
export interface PickerProps extends Omit<PickerInputProps, "value" | "defaultValue" | "onChange" | "className"> {
    className?: string;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    leading?: React.ReactNode;
    trailing?: React.ReactNode;
    /** 浮动标签：由 Field 外壳绘制，空值未聚焦时停在值线上承担空态文案（不提供 placeholder）。 */
    label?: React.ReactNode;
    children?: React.ReactNode;
    panelRef?: React.Ref<HTMLDivElement>;
    matchPanelWidth?: boolean;
    classNames?: PickerClassNames;
    styles?: PickerStyles;
}
export function Picker({ className, value: controlledValue, defaultValue = "", onValueChange, open: controlledOpen, defaultOpen = false, onOpenChange, disabled, leading, trailing, label, children, panelRef, matchPanelWidth = true, classNames, styles, style, onClick: onClickProp, onKeyDown: onKeyDownProp, "aria-invalid": ariaInvalid, ...props }: PickerProps) {
    const anchorName = `--picker-${React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "")}`;
    const panelId = `${anchorName}-panel`;
    const popoverRef = useMergedPanelRef<HTMLDivElement>(panelRef);
    const [uncontrolledValue, setValue] = React.useState(defaultValue);
    const [uncontrolledOpen, setOpen] = React.useState(defaultOpen);
    const isValueControlled = controlledValue !== undefined;
    const isOpenControlled = controlledOpen !== undefined;
    const value = isValueControlled ? controlledValue : uncontrolledValue;
    const open = disabled ? false : isOpenControlled ? controlledOpen : uncontrolledOpen;
    const handleOpenChange = React.useCallback((next: boolean) => {
        if (disabled)
            return;
        if (!isOpenControlled)
            setOpen(next);
        onOpenChange?.(next);
    }, [disabled, isOpenControlled, onOpenChange]);
    useFloatingPanel({
        open,
        panelRef: popoverRef,
        onOpenChange: handleOpenChange,
        restoreFocus: true,
    });
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!isValueControlled)
            setValue(e.target.value);
        onValueChange?.(e.target.value);
    };
    return (<>
      <Field data-anchor-name={anchorName} style={style} className={className} data-open={open || undefined} data-invalid={ariaInvalid || undefined} data-disabled={disabled || undefined} aria-disabled={disabled || undefined} label={label} filled={value.length > 0} disabled={disabled} invalid={ariaInvalid === true || ariaInvalid === "true"} classNames={{ label: classNames?.label }} prefix={leading ? (<span className={classNames?.leading} style={styles?.leading}>{leading}</span>) : undefined} suffix={trailing ? (<span className={classNames?.trailing} style={styles?.trailing}>{trailing}</span>) : undefined}>
        <PickerInput {...props} disabled={disabled} aria-invalid={ariaInvalid} style={styles?.input} value={value} aria-expanded={open} aria-controls={panelId} aria-label={typeof label === "string" ? label : props["aria-label"]} onClick={(e) => {
            onClickProp?.(e);
            if (!e.defaultPrevented)
                handleOpenChange(!open);
        }} onChange={handleInputChange} onKeyDown={(e) => {
            onKeyDownProp?.(e);
            if (e.defaultPrevented)
                return;
            if (e.key === "Escape") {
                handleOpenChange(false);
                return;
            }
            if (e.key === "ArrowDown" && !open) {
                e.preventDefault();
                handleOpenChange(true);
            }
        }} data-trailing={trailing ? "true" : undefined} className={classNames?.input}/>
      </Field>
      <PickerContent ref={popoverRef} id={panelId} anchorName={anchorName} matchWidth={matchPanelWidth} onKeyDown={(e) => {
            if (e.key === "Escape") {
                e.preventDefault();
                handleOpenChange(false);
            }
        }} style={styles?.popover} className={classNames?.popover}>
        {children}
      </PickerContent>
    </>);
}
