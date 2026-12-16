"use client";
import * as React from "react";
import { ListBox, useListBoxNavigation, type ListBoxClassNames } from "./listbox";
import { Field } from "./field";
import { PopoverContent } from "./popover";
import { useRemotePagination } from "../utils/use-remote-pagination";

export interface UseComboboxOptions<T> {
    open: boolean;
    items: T[];
    isItemDisabled?: (item: T) => boolean;
    onSelect?: (item: T, index: number) => void;
}
export interface UseComboboxReturn {
    highlightIndex: number | null;
    setHighlightIndex: React.Dispatch<React.SetStateAction<number | null>>;
    handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
    reset: () => void;
}
export function useCombobox<T>({ open, items, isItemDisabled, onSelect, }: UseComboboxOptions<T>): UseComboboxReturn {
    const navigation = useListBoxNavigation<T>({
        items,
        isItemDisabled: isItemDisabled === undefined ? undefined : (item) => isItemDisabled(item),
        onSelect: (item, index) => onSelect?.(item, index),
    });
    const { setHighlightIndex } = navigation;
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (!open || items.length === 0)
            return;
        if (e.key === " ")
            return;
        navigation.handleKeyDown(e);
    };
    const reset = React.useCallback(() => setHighlightIndex(null), [setHighlightIndex]);
    return { highlightIndex: navigation.highlightIndex, setHighlightIndex, handleKeyDown, reset };
}

export function useCompositionGuard(onEnd: (text: string) => void) {
    const composingRef = React.useRef(false);
    const latestRef = React.useRef("");
    const onEndRef = React.useRef(onEnd);
    React.useLayoutEffect(() => {
        onEndRef.current = onEnd;
    });
    const track = React.useCallback((text: string) => {
        latestRef.current = text;
    }, []);
    const isComposing = React.useCallback(() => composingRef.current, []);
    const handleCompositionStart = React.useCallback(() => {
        composingRef.current = true;
    }, []);
    const handleCompositionEnd = React.useCallback(() => {
        if (!composingRef.current)
            return;
        composingRef.current = false;
        onEndRef.current(latestRef.current);
    }, []);
    return { track, isComposing, handleCompositionStart, handleCompositionEnd };
}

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
    const composition = useCompositionGuard((finalText) => {
        if (!isControlled)
            setValue(finalText);
        reset();
        if (fetcher)
            remote.search(finalText);
        onValueChange?.(finalText);
    });
    function commit(item: string) {
        if (!isControlled)
            setValue(item);
        composition.track(item);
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
    return (<ComboboxField {...props} label={label} open={open} onOpenChange={handleOpenChange} value={value} onValueChange={(next) => {
            composition.track(next);
            if (!isControlled)
                setValue(next);
            if (composition.isComposing())
                return;
            onValueChange?.(next);
            reset();
            if (fetcher)
                remote.search(next);
        }} onCompositionStart={(e) => {
            composition.handleCompositionStart();
            onCompositionStartProp?.(e);
        }} onCompositionEnd={(e) => {
            composition.handleCompositionEnd();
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
    </ComboboxField>);
}

export interface ComboboxRootProps extends Omit<React.ComponentProps<"div">, "className"> {
    className?: string;
    anchorName?: string;
}
export function ComboboxRoot({ className, anchorName, ...props }: ComboboxRootProps) {
    return <div {...props} data-anchor-name={anchorName} className={className}/>;
}
export interface ComboboxInputProps extends Omit<React.ComponentProps<"input">, "className"> {
    className?: string;
}
export function ComboboxInput({ "aria-expanded": ariaExpanded = false, "aria-controls": ariaControls, ...props }: ComboboxInputProps) {
    const autoId = React.useId();
    const id = props.id ?? autoId;
    return (<input role="combobox" {...props} aria-expanded={ariaExpanded} aria-controls={ariaControls} id={id}/>);
}
export interface ComboboxContentProps extends Omit<React.ComponentProps<"div">, "className"> {
    className?: string;
    anchorName?: string;
    matchWidth?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    autofocus?: boolean;
    restoreFocus?: boolean;
}
export function ComboboxContent({ className, anchorName, matchWidth = true, open, onOpenChange, autofocus = false, restoreFocus = true, ...props }: ComboboxContentProps) {
    return <PopoverContent {...props} open={open} onOpenChange={onOpenChange} anchorName={anchorName} placement={{ side: "bottom", align: "center", gap: 4, matchWidth: matchWidth && Boolean(anchorName) }} autofocus={autofocus} restoreFocus={restoreFocus} className={className}/>;
}
export interface ComboboxFieldClassNames {
    input?: string;
    leading?: string;
    trailing?: string;
    label?: string;
    popover?: string;
}
export interface ComboboxFieldStyles {
    input?: React.CSSProperties;
    leading?: React.CSSProperties;
    trailing?: React.CSSProperties;
    popover?: React.CSSProperties;
}
export interface ComboboxFieldProps extends Omit<ComboboxInputProps, "value" | "defaultValue" | "onChange" | "className"> {
    className?: string;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    leading?: React.ReactNode;
    trailing?: React.ReactNode;
    label?: React.ReactNode;
    children?: React.ReactNode;
    panelRef?: React.Ref<HTMLDivElement>;
    matchPanelWidth?: boolean;
    classNames?: ComboboxFieldClassNames;
    styles?: ComboboxFieldStyles;
}
export function ComboboxField({ className, value: controlledValue, defaultValue = "", onValueChange, open: controlledOpen, defaultOpen = false, onOpenChange, disabled, leading, trailing, label, children, panelRef, matchPanelWidth = true, classNames, styles, style, onClick: onClickProp, onKeyDown: onKeyDownProp, "aria-invalid": ariaInvalid, ...props }: ComboboxFieldProps) {
    const anchorName = `--combobox-${React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "")}`;
    const panelId = `${anchorName}-panel`;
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
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!isValueControlled)
            setValue(e.target.value);
        onValueChange?.(e.target.value);
    };
    return (<>
      <Field data-anchor-name={anchorName} style={style} className={className} data-open={open || undefined} data-invalid={ariaInvalid || undefined} data-disabled={disabled || undefined} aria-disabled={disabled || undefined} label={label} filled={value.length > 0} disabled={disabled} invalid={ariaInvalid === true || ariaInvalid === "true"} classNames={{ label: classNames?.label }} prefix={leading ? (<span className={classNames?.leading} style={styles?.leading}>{leading}</span>) : undefined} suffix={trailing ? (<span className={classNames?.trailing} style={styles?.trailing}>{trailing}</span>) : undefined}>
        <ComboboxInput {...props} disabled={disabled} aria-invalid={ariaInvalid} style={styles?.input} value={value} aria-expanded={open} aria-controls={panelId} aria-label={typeof label === "string" ? label : props["aria-label"]} onClick={(e) => {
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
      <ComboboxContent ref={panelRef} id={panelId} anchorName={anchorName} matchWidth={matchPanelWidth} open={open} onOpenChange={handleOpenChange} style={styles?.popover} className={classNames?.popover}>
        {children}
      </ComboboxContent>
    </>);
}
