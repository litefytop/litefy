"use client";
import * as React from "react";
import { ChevronDownIcon } from "../icons/icon-chevron-down";
import { Field } from "./field";
import type { SelectOption, SelectOptionGroup } from "./select";
import { TooltipContent, useTooltipWiring } from "./tooltip";
export interface NativeSelectClassNames {
    field?: string;
    label?: string;
    suffix?: string;
    chevron?: string;
    hint?: string;
    hintKey?: string;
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
    const uid = React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "");
    const hintId = `hint-${uid}`;
    const hintAnchor = `--hint-${uid}`;
    const hintWiring = useTooltipWiring({ popoverId: hintId, anchorName: hintAnchor, delay: 0 });
    const describedBy = [hintId, props["aria-describedby"]].filter(Boolean).join(" ") || undefined;
    /* 值不在 options 中时，UA 会自动选中并显示首个选项，其文字压住落回值线的浮层标签——
       commit 阶段强制 selectedIndex=-1 空白显示（蓝图 components/native-select.md 第 9 条，用户定 2026-12-11） */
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
        aria-describedby={describedBy}
        onChange={handleChange}
        onFocus={(event) => {
          props.onFocus?.(event);
          if (event.currentTarget.matches(":focus-visible"))
            hintWiring.focus();
        }}
        onBlur={(event) => {
          props.onBlur?.(event);
          hintWiring.blur();
        }}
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
      <span aria-hidden data-anchor-name={hintAnchor} className="pointer-events-none absolute right-0 top-0 size-0"/>
      <TooltipContent id={hintId} anchorName={hintAnchor} delay={0} aria-hidden data-float-side="top" data-float-align="end" data-float-gap={8} className={classNames?.hint}>
        <kbd className={classNames?.hintKey}>↑</kbd>
        <kbd className={classNames?.hintKey}>↓</kbd>
        <span>Select</span>
      </TooltipContent>
    </Field>);
}
