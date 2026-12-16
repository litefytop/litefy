"use client";
import * as React from "react";
import { CheckIcon } from "../icons/icon-check";
import { PopoverContent, usePopoverTrigger } from "./popover";
import { FieldShell, useFieldIds, type FieldClassNames } from "./field";
import { ListBox } from "./listbox";
import { Button } from "./button";
import { resolveSlotClassName, type SlotClassName } from "../utils/cn";
export interface MultiSelectOption {
    label: string;
    value: string;
    group?: string;
    disabled?: boolean;
}
export interface MultiSelectProps extends Omit<React.ComponentProps<"button">, "children" | "className" | "style" | "type" | "onChange"> {
    options: MultiSelectOption[];
    value?: string[];
    defaultValue?: string[];
    onChange?: (values: string[]) => void;
    trigger?: React.ReactNode;
    label?: React.ReactNode;
    description?: React.ReactNode;
    invalid?: boolean;
    error?: React.ReactNode;
    fieldClassNames?: FieldClassNames;
    name?: string;
    className?: string;
    classNames?: {
        content?: string;
        list?: string;
        group?: string;
        option?: SlotClassName;
        check?: SlotClassName;
        triggerValue?: string;
        field?: string;
        footer?: string;
        hint?: string;
        hintKey?: string;
    };
    checkNode?: React.ReactNode;
    styles?: {
        list?: React.CSSProperties;
        option?: React.CSSProperties;
    };
    disabled?: boolean;
}
const NO_VALUES: string[] = [];
export function MultiSelect({ options, value, defaultValue = NO_VALUES, onChange, trigger, label, description, invalid, error, fieldClassNames, name, className, classNames, checkNode, styles, disabled, ...props }: MultiSelectProps) {
    const [uncontrolledValue, setValue] = React.useState<string[]>(defaultValue);
    const isControlled = value !== undefined;
    const innerValue = isControlled ? value : uncontrolledValue;
    const [open, setOpen] = React.useState(false);
    const [highlight, setHighlight] = React.useState<number | null>(null);
    const triggerRef = React.useRef<HTMLButtonElement>(null);
    const hiddenRef = React.useRef<HTMLInputElement>(null);
    const mountedRef = React.useRef(false);
    const listId = React.useId();
    React.useEffect(() => {
        if (!mountedRef.current) {
            mountedRef.current = true;
            return;
        }
        if (name) {
            hiddenRef.current?.dispatchEvent(new CustomEvent("change", { bubbles: true, detail: innerValue.join(",") }));
        }
    }, [innerValue, name]);
    const hasGroups = options.some((option) => option.group);
    const selectedSet = React.useMemo(() => new Set(innerValue), [innerValue]);
    const setOpenState = (next: boolean) => {
        if (disabled && next)
            return;
        setOpen(next);
        if (!next) {
            setHighlight(null);
            triggerRef.current?.focus();
            return;
        }
        const selectedIdx = options.findIndex((option) => !option.disabled && selectedSet.has(option.value));
        const firstEnabled = options.findIndex((option) => !option.disabled);
        setHighlight(selectedIdx === -1 ? (firstEnabled === -1 ? null : firstEnabled) : selectedIdx);
    };
    const { triggerProps, contentProps, anchorName } = usePopoverTrigger({
        open,
        onOpenChange: setOpenState,
    });
    const setTriggerRef = (node: HTMLButtonElement | null) => {
        triggerRef.current = node;
    };
    const toggle = (option: MultiSelectOption) => {
        if (disabled || option.disabled)
            return;
        const next = selectedSet.has(option.value)
            ? innerValue.filter((v) => v !== option.value)
            : [...innerValue, option.value];
        if (!isControlled)
            setValue(next);
        onChange?.(next);
    };
    const valueText = innerValue.length > 0 ? `${innerValue.length} selected` : "";
    const defaultTrigger = (<span className={classNames?.triggerValue} data-empty={innerValue.length === 0 || undefined}>{valueText}</span>);
    const ids = useFieldIds(props.id);
    const describedBy = error ? ids.alertId : description !== undefined ? ids.hintId : props["aria-describedby"];
    return (<>
      {name && <input type="hidden" ref={hiddenRef} name={name} value={innerValue.join(",")}/>}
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
        filled={innerValue.length > 0}
        className={classNames?.field}
      >
        <Button {...props} {...triggerProps} ref={setTriggerRef} type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={listId} aria-label={typeof label === "string" ? label : props["aria-label"]} aria-invalid={invalid || undefined} aria-describedby={describedBy} disabled={disabled} id={ids.id} className={className}>
          {trigger ?? defaultTrigger}
        </Button>
      </FieldShell>
      <PopoverContent {...contentProps} open={open} onOpenChange={setOpenState} placement={{ matchWidth: true }} anchorName={anchorName} className={classNames?.content}>
        <ListBox id={listId} items={options} getKey={(option) => option.value} renderItem={(option) => {
            const itemDisabled = disabled || Boolean(option.disabled);
            const selected = selectedSet.has(option.value);
            return (<>
              <span className="min-w-0 flex-1 truncate">{option.label}</span>
              {selected && (checkNode ?? (<CheckIcon aria-hidden data-selected="true" className={resolveSlotClassName(classNames?.check, { disabled: itemDisabled })}/>))}
            </>);
        }} highlightIndex={highlight} onHighlightChange={setHighlight} isItemDisabled={(option) => disabled || Boolean(option.disabled)} isSelected={(option) => selectedSet.has(option.value)} onToggleCheck={(option) => toggle(option)} getGroup={hasGroups ? (option) => option.group ?? "" : undefined} renderGroupHeader={hasGroups ? (group) => group : undefined} aria-label={typeof label === "string" ? label : undefined} className={classNames?.list} style={styles?.list} classNames={{ item: classNames?.option, groupHeader: classNames?.group }} styles={{ item: styles?.option }}/>
        <div data-hint-footer="" aria-hidden className={classNames?.footer}>
        <span data-hint="" className={classNames?.hint}>
          <kbd data-hint-key="" className={classNames?.hintKey}>↑</kbd>
          <kbd data-hint-key="" className={classNames?.hintKey}>↓</kbd>
          <span>Move</span>
        </span>
        <span data-hint="" className={classNames?.hint}>
          <kbd data-hint-key="" className={classNames?.hintKey}>↵</kbd>
          <span>Toggle</span>
        </span>
        <span data-hint="" className={classNames?.hint}>
          <kbd data-hint-key="" className={classNames?.hintKey}>esc</kbd>
          <span>Close</span>
        </span>
      </div>
      </PopoverContent>
    </>);
}
