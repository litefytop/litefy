"use client";
import * as React from "react";
import { ChevronDownIcon } from "../icons/icon-chevron-down";
import { Field } from "./field";
import type { SelectOption, SelectOptionGroup } from "./select";
export interface NativeSelectClassNames {
    field?: string;
    label?: string;
    suffix?: string;
    chevron?: string;
}
export interface NativeSelectProps extends Omit<React.ComponentProps<"select">, "onChange" | "value" | "defaultValue" | "children" | "className" | "style" | "size" | "multiple"> {
    options: (SelectOption | SelectOptionGroup)[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    label?: React.ReactNode;
    className?: string;
    style?: React.CSSProperties;
    classNames?: NativeSelectClassNames;
}
export function NativeSelect({ options, value: controlledValue, defaultValue = "", onValueChange, label, disabled, className, style, "aria-label": ariaLabel, classNames, ...props }: NativeSelectProps) {
    const [uncontrolledValue, setValue] = React.useState(defaultValue);
    const isControlled = controlledValue !== undefined;
    const value = isControlled ? controlledValue : uncontrolledValue;
    const flat = React.useMemo(() => options.flatMap((item) => ("options" in item ? item.options : [item])), [options]);
    const filled = flat.some((option) => option.value === value);
    const setSelectRef = (node: HTMLSelectElement | null) => {
        if (node && !filled && node.selectedIndex !== -1) {
            node.selectedIndex = -1;
        }
    };
    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        if (!isControlled)
            setValue(event.target.value);
        onValueChange?.(event.target.value);
    };
    return (<Field disabled={disabled} filled={filled} label={label} className={classNames?.field} classNames={{ label: classNames?.label, suffix: classNames?.suffix }} suffix={<ChevronDownIcon aria-hidden className={classNames?.chevron}/>}>
      <select
        ref={setSelectRef}
        {...props}
        disabled={disabled}
        value={isControlled ? controlledValue : undefined}
        defaultValue={isControlled ? undefined : defaultValue}
        aria-label={typeof label === "string" ? label : ariaLabel}
        onChange={handleChange}
        className={className}
        style={style}
      >
        {options.map((item) => "options" in item ? (<optgroup key={item.group} label={item.group}>
            {item.options.map((option) => (<option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>))}
          </optgroup>) : (<option key={item.value} value={item.value} disabled={item.disabled}>
            {item.label}
          </option>))}
      </select>
    </Field>);
}
