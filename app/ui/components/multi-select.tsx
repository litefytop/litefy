"use client";
import * as React from "react";
import { CheckIcon } from "../icons/icon-check";
import { PopoverContent, usePopoverTrigger } from "./popover";
import { FormField, type FieldClassNames, type FieldValidateResult } from "./form-field";
import { Field } from "./field";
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
    validate?: (value: string) => FieldValidateResult | Promise<FieldValidateResult>;
    validateTrigger?: "submit" | "change" | "blur";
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
export function MultiSelect({ options, value, defaultValue = NO_VALUES, onChange, trigger, label, description, validate, validateTrigger, fieldClassNames, name, className, classNames, checkNode, styles, disabled, ...props }: MultiSelectProps) {
    const [uncontrolledValue, setValue] = React.useState<string[]>(defaultValue);
    const isControlled = value !== undefined;
    const innerValue = isControlled ? value : uncontrolledValue;
    const [open, setOpen] = React.useState(false);
    const [highlight, setHighlight] = React.useState<number | null>(null);
    const listRef = React.useRef<HTMLUListElement>(null);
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
    const { groups, flat, flatIndex } = React.useMemo(() => {
        const map = new Map<string, MultiSelectOption[]>();
        const flatOptions: MultiSelectOption[] = [];
        const optionIndexes = new Map<MultiSelectOption, number>();
        options.forEach((option, index) => {
            const key = option.group ?? "";
            const group = map.get(key);
            if (group)
                group.push(option);
            else
                map.set(key, [option]);
            flatOptions.push(option);
            optionIndexes.set(option, index);
        });
        return { groups: [...map.entries()], flat: flatOptions, flatIndex: optionIndexes };
    }, [options]);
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
        const selectedIdx = flat.findIndex((option) => !option.disabled && selectedSet.has(option.value));
        const firstEnabled = flat.findIndex((option) => !option.disabled);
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
    const move = (delta: 1 | -1) => {
        if (flat.length === 0)
            return;
        setHighlight((prev) => {
            for (let step = 1; step <= flat.length; step++) {
                const index = prev === null
                    ? delta === 1 ? step - 1 : flat.length - step
                    : (prev + delta * step + flat.length * 2) % flat.length;
                if (!flat[index].disabled)
                    return index;
            }
            return null;
        });
    };
    const handleListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                move(1);
                break;
            case "ArrowUp":
                e.preventDefault();
                move(-1);
                break;
            case "Enter":
            case " ":
                e.preventDefault();
                if (highlight !== null)
                    toggle(flat[highlight]);
                break;
            case "Escape":
                e.preventDefault();
                setOpenState(false);
                break;
        }
    };
    React.useEffect(() => {
        if (highlight === null)
            return;
        listRef.current?.querySelectorAll("[role='option']")[highlight]?.scrollIntoView({ block: "nearest" });
    }, [highlight]);
    const valueText = innerValue.length > 0 ? `${innerValue.length} selected` : "";
    const defaultTrigger = (<span className={classNames?.triggerValue} data-empty={innerValue.length === 0 || undefined}>{valueText}</span>);
    const composeBody = (field?: { id: string; describedBy: string | undefined; invalid: boolean; label?: React.ReactNode; labeled?: boolean }) => (<>
      <Field
        data-invalid={field?.invalid || undefined}
        disabled={disabled}
        invalid={field?.invalid}
        focused={open}
        filled={innerValue.length > 0}
        label={field?.labeled ? field.label : label !== null && label !== undefined ? label : undefined}
        classNames={field?.labeled ? undefined : { label: fieldClassNames?.label }}
        className={classNames?.field}
      >
        <button {...props} {...triggerProps} ref={setTriggerRef} type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={listId} aria-label={typeof label === "string" ? label : props["aria-label"]} aria-invalid={field?.invalid || undefined} aria-describedby={field?.describedBy ?? props["aria-describedby"]} disabled={disabled} id={field?.id ?? props.id} className={className}>
          {trigger ?? defaultTrigger}
        </button>
      </Field>
      <PopoverContent {...contentProps} open={open} onOpenChange={setOpenState} placement={{ matchWidth: true }} anchorName={anchorName} onKeyDown={handleListKeyDown} className={classNames?.content}>
      <ul ref={listRef} id={listId} role="listbox" aria-multiselectable="true" aria-label={typeof label === "string" ? label : undefined} className={classNames?.list} style={styles?.list}>
        {groups.map(([group, items]) => (<React.Fragment key={group}>
            {group && (<li role="presentation" className={classNames?.group}>{group}</li>)}
            {items.map((option) => {
                const idx = flatIndex.get(option)!;
                const selected = selectedSet.has(option.value);
                const itemDisabled = disabled || Boolean(option.disabled);
                return (<li key={option.value} role="option" aria-selected={selected} aria-disabled={itemDisabled || undefined} data-disabled={itemDisabled || undefined} data-selected={selected || undefined} data-highlighted={!itemDisabled && idx === highlight || undefined} data-grouped={option.group ? "true" : undefined} tabIndex={!itemDisabled && idx === highlight ? 0 : -1} onClick={() => toggle(option)} onMouseMove={() => { if (!itemDisabled) setHighlight(idx); }} className={resolveSlotClassName(classNames?.option, { disabled: itemDisabled })} style={styles?.option}>
                    <span className="min-w-0 flex-1 truncate">{option.label}</span>
                    {selected && (checkNode ?? (<CheckIcon aria-hidden data-selected="true" className={resolveSlotClassName(classNames?.check, { disabled: itemDisabled })}/>))}
                  </li>);
            })}
          </React.Fragment>))}
      </ul>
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
    if (description === undefined && validate === undefined) {
        return composeBody();
    }
    return (<FormField
      name={name ?? ""}
      label={label}
      description={description}
      validate={validate}
      validateTrigger={validateTrigger}
      fieldClassNames={fieldClassNames}
    >
      {(f) => composeBody({ id: f.id, describedBy: f.describedBy, invalid: f.invalid, label: f.label, labeled: f.labeled })}
    </FormField>);
}
