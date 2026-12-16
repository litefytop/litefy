"use client";
import * as React from "react";
import { ChevronDownIcon } from "../icons/icon-chevron-down";
import { FieldShell, useFieldIds, type FieldClassNames } from "./field";
import { ListBox } from "./listbox";
import { PopoverContent } from "./popover";
import { Button } from "./button";
export type SelectOption = {
    label: string;
    value: string;
    disabled?: boolean;
};
export type SelectOptionGroup = {
    group: string;
    options: SelectOption[];
};
export interface SelectClassNames {
    panel?: string;
    list?: string;
    label?: string;
    option?: string;
    value?: string;
    chevron?: string;
    empty?: string;
    field?: string;
    suffix?: string;
    footer?: string;
    hint?: string;
    hintKey?: string;
}export interface SelectProps extends Omit<React.ComponentProps<"button">, "onChange" | "value" | "defaultValue" | "children" | "type" | "className" | "style"> {
    options: (SelectOption | SelectOptionGroup)[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    align?: "start" | "center" | "end";
    matchTriggerWidth?: boolean;
    label?: React.ReactNode;
    description?: React.ReactNode;
    invalid?: boolean;
    error?: React.ReactNode;
    fieldClassNames?: FieldClassNames;
    name?: string;
    className?: string;
    style?: React.CSSProperties;
    classNames?: SelectClassNames;
    chevronNode?: React.ReactNode;
    styles?: {
        panel?: React.CSSProperties;
    };
}
export function Select({ options, value: controlledValue, defaultValue = "", onValueChange, label, description, invalid, error, fieldClassNames, disabled, name, className, style, "aria-haspopup": ariaHasPopup, classNames, chevronNode, styles, open: controlledOpen, onOpenChange, align = "center", matchTriggerWidth = true, ref, ...props }: SelectProps) {
    const isControlled = controlledValue !== undefined;
    const isOpenControlled = controlledOpen !== undefined;
    const uid = React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "");
    const anchorName = `--select-${uid}`;
    const triggerRef = React.useRef<HTMLButtonElement>(null);
    const hiddenRef = React.useRef<HTMLInputElement>(null);
    const mountedRef = React.useRef(false);
    const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false);
    const [uncontrolledValue, setValue] = React.useState(defaultValue);
    const [highlightIndex, setHighlightIndex] = React.useState<number | null>(null);
    const value = isControlled ? controlledValue : uncontrolledValue;
    const open = !disabled && (isOpenControlled ? controlledOpen : uncontrolledOpen);
    const flat = React.useMemo(() => options.flatMap((item) => ("options" in item ? item.options : [item])), [options]);
    const optionGroup = React.useMemo(() => {
        const map = new Map<SelectOption, string>();
        let grouped = false;
        for (const item of options) {
            if ("options" in item) {
                grouped = true;
                for (const option of item.options)
                    map.set(option, item.group);
            }
        }
        return grouped ? map : null;
    }, [options]);
    const selectedLabel = flat.find((option) => option.value === value)?.label ?? null;
    const setOpenState = (next: boolean) => {
        if (disabled && next) return;
        if (!isOpenControlled)
            setUncontrolledOpen(next);
        onOpenChange?.(next);
    };
    const [prevOpen, setPrevOpen] = React.useState(open);
    if (open !== prevOpen) {
        setPrevOpen(open);
        if (!open) {
            setHighlightIndex(null);
        }
        else {
            const selectedIdx = flat.findIndex((option) => option.value === value);
            setHighlightIndex(selectedIdx === -1 ? (flat.length ? 0 : null) : selectedIdx);
        }
    }
    React.useEffect(() => {
        if (!mountedRef.current) {
            mountedRef.current = true;
            return;
        }
        if (name) {
            hiddenRef.current?.dispatchEvent(new CustomEvent("change", { bubbles: true, detail: value }));
        }
    }, [value, name]);
    const setTriggerRef = (node: HTMLButtonElement | null) => {
        triggerRef.current = node;
        if (typeof ref === "function") {
            ref(node);
        }
        else if (ref) {
            ref.current = node;
        }
    };
    const commit = (option: SelectOption) => {
        if (disabled || option.disabled) return;
        if (!isControlled)
            setValue(option.value);
        onValueChange?.(option.value);
        triggerRef.current?.focus();
        setOpenState(false);
    };
    const moveHighlight = (delta: 1 | -1) => {
        if (flat.length === 0)
            return;
        setHighlightIndex((prev) => {
            if (prev === null)
                return delta === 1 ? 0 : flat.length - 1;
            return (prev + delta + flat.length) % flat.length;
        });
    };
    const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
        props.onKeyDown?.(e);
        if (e.defaultPrevented || disabled)
            return;
        switch (e.key) {
            case "ArrowDown":
            case "ArrowUp":
                e.preventDefault();
                if (!open)
                    setOpenState(true);
                else
                    moveHighlight(e.key === "ArrowDown" ? 1 : -1);
                return;
            case "Enter":
            case " ":
                e.preventDefault();
                if (open && highlightIndex !== null)
                    commit(flat[highlightIndex]);
                else
                    setOpenState(!open);
                return;
            case "Escape":
                if (open) {
                    e.preventDefault();
                    setOpenState(false);
                }
                return;
            case "Home":
                if (open) {
                    e.preventDefault();
                    setHighlightIndex(flat.length ? 0 : null);
                }
                return;
            case "End":
                if (open) {
                    e.preventDefault();
                    setHighlightIndex(flat.length ? flat.length - 1 : null);
                }
                return;
            case "Tab":
                setOpenState(false);
                break;
        }
    };
    const selectOption = (option: SelectOption | undefined) => {
        if (option)
            commit(option);
    };
    const ids = useFieldIds(props.id);
    const describedBy = error ? ids.alertId : description !== undefined ? ids.hintId : props["aria-describedby"];
    return (<>
      {name && <input type="hidden" ref={hiddenRef} name={name} value={value}/>}
      <FieldShell
        htmlFor={ids.id}
        labelId={ids.labelId}
        hintId={ids.hintId}
        alertId={ids.alertId}
        label={label}
        description={description}
        error={error}
        invalid={invalid}
        fieldClassNames={fieldClassNames}
        disabled={disabled}
        focused={open}
        filled={Boolean(selectedLabel)}
        classNames={{ suffix: classNames?.suffix }}
        className={classNames?.field}
        suffix={chevronNode ?? <ChevronDownIcon aria-hidden className={classNames?.chevron} data-open={open || undefined}/>}
      >
      <Button {...props} ref={setTriggerRef} type="button" role="combobox" disabled={disabled} id={ids.id} aria-describedby={describedBy} aria-invalid={invalid || undefined} aria-label={typeof label === "string" ? label : props["aria-label"]} aria-haspopup={ariaHasPopup ?? "listbox"} aria-expanded={open} aria-controls={`${anchorName}-panel`} aria-activedescendant={open && highlightIndex !== null ? `${anchorName}-panel-${highlightIndex}` : undefined} data-open={open || undefined} data-anchor-name={anchorName} onClick={() => !disabled && setOpenState(!open)} onKeyDown={handleTriggerKeyDown} className={className} style={style}>
        <span className={classNames?.value} data-empty={!selectedLabel || undefined}>{selectedLabel ?? ""}</span>
      </Button>
      </FieldShell>
      <PopoverContent open={open} onOpenChange={(next) => {
            if (!next)
                setOpenState(false);
        }} anchorName={anchorName} placement={{ side: "bottom", align, gap: 4, matchWidth: matchTriggerWidth }} autofocus={false} className={classNames?.panel} style={styles?.panel}>
        <ListBox id={`${anchorName}-panel`} items={flat} getKey={(option) => option.value} renderItem={(option) => option.label} empty="No options available" highlightIndex={highlightIndex} onHighlightChange={setHighlightIndex} onSelect={(option) => selectOption(option)} isItemDisabled={(option) => Boolean(disabled || option.disabled)} isSelected={(option) => option.value === value} getGroup={optionGroup ? (option) => optionGroup.get(option) ?? "" : undefined} renderGroupHeader={optionGroup ? (group) => group : undefined} aria-label={typeof label === "string" ? label : undefined} className={classNames?.list} classNames={{ item: classNames?.option, empty: classNames?.empty, groupHeader: classNames?.label }}/>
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
      </PopoverContent>
    </>);
}
