"use client";
import * as React from "react";
import { Check } from "./icons";
import { Popover } from "./popover";
import { Field, useFieldLabelLayout, type FieldClassNames, type FieldLabelLayout, type FieldValidateResult } from "./form";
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
    placeholder?: string;
    label?: React.ReactNode;
    labelLayout?: FieldLabelLayout;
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
    };
    checkNode?: React.ReactNode;
    styles?: {
        list?: React.CSSProperties;
        option?: React.CSSProperties;
    };
    disabled?: boolean;
}
const NO_VALUES: string[] = [];
export function MultiSelect({ options, value, defaultValue = NO_VALUES, onChange, trigger, placeholder = "Select options", label, labelLayout, description, validate, validateTrigger, fieldClassNames, name, className, classNames, checkNode, styles, disabled, ...props }: MultiSelectProps) {
    const layout = useFieldLabelLayout(labelLayout);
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
    const valueText = innerValue.length > 0 ? `${placeholder} (${innerValue.length})` : placeholder;
    const defaultTrigger = layout === "cell" && label !== undefined
        ? (<>
            <span className="mr-auto truncate">{label}</span>
            <span className="ml-auto truncate">{valueText}</span>
          </>)
        : valueText;
    const composeBody = (field?: { id: string; describedBy: string | undefined; invalid: boolean }) => (<Popover {...props} id={field?.id ?? props.id} aria-describedby={field?.describedBy ?? props["aria-describedby"]} aria-invalid={field?.invalid || undefined} aria-haspopup="listbox" aria-controls={listId} placement={{ matchWidth: true }} open={open} onOpenChange={setOpenState} trigger={trigger ?? defaultTrigger} contentKeyDown={handleListKeyDown} disabled={disabled} classNames={{ trigger: className, content: classNames?.content }}>
      <ul ref={listRef} id={listId} role="listbox" aria-multiselectable="true" aria-label={placeholder} className={classNames?.list} style={styles?.list}>
        {groups.map(([group, items]) => (<React.Fragment key={group}>
            {group && (<li role="presentation" className={classNames?.group}>{group}</li>)}
            {items.map((option) => {
                const idx = flatIndex.get(option)!;
                const selected = selectedSet.has(option.value);
                const itemDisabled = disabled || Boolean(option.disabled);
                return (<li key={option.value} role="option" aria-selected={selected} aria-disabled={itemDisabled || undefined} data-disabled={itemDisabled || undefined} data-selected={selected || undefined} data-highlighted={!itemDisabled && idx === highlight || undefined} data-grouped={option.group ? "true" : undefined} tabIndex={!itemDisabled && idx === highlight ? 0 : -1} onClick={() => toggle(option)} onMouseMove={() => { if (!itemDisabled) setHighlight(idx); }} className={resolveSlotClassName(classNames?.option, { disabled: itemDisabled })} style={styles?.option}>
                    <span className="min-w-0 flex-1 truncate">{option.label}</span>
                    {selected && (checkNode ?? (<Check aria-hidden data-selected="true" className={resolveSlotClassName(classNames?.check, { disabled: itemDisabled })}/>))}
                  </li>);
            })}
          </React.Fragment>))}
      </ul>
    </Popover>);
    if (description === undefined && validate === undefined && !(label !== undefined && layout !== "cell")) {
        return composeBody();
    }
    return (<Field
      name={name ?? ""}
      label={layout === "cell" ? undefined : label}
      labelLayout={layout}
      description={description}
      validate={validate}
      validateTrigger={validateTrigger}
      fieldClassNames={fieldClassNames}
    >
      {(f) => composeBody({ id: f.id, describedBy: f.describedBy, invalid: f.invalid })}
    </Field>);
}
