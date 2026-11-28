"use client";
import * as React from "react";
import {
  Checkbox as CheckboxHeadless,
  checkboxGroupArrowNav,
  useCheckboxGroupSelection,
} from "./checkbox";
import type { CheckboxClassNames, CheckboxProps } from "./checkbox";

export interface CheckboxCardClassNames extends CheckboxClassNames {
  content?: string;
  title?: string;
  description?: string;
}
export interface CheckboxCardStyles {
  label?: React.CSSProperties;
  indicator?: React.CSSProperties;
  content?: React.CSSProperties;
  title?: React.CSSProperties;
  description?: React.CSSProperties;
}
export interface CheckboxCardProps
  extends Omit<CheckboxProps, "children" | "lineThrough" | "classNames" | "styles"> {
  label: React.ReactNode;
  description?: React.ReactNode;
  classNames?: CheckboxCardClassNames;
  styles?: CheckboxCardStyles;
}
export function CheckboxCard({
  label,
  description,
  classNames,
  styles,
  ...props
}: CheckboxCardProps) {
  return (
    <CheckboxHeadless
      {...props}
      classNames={{
        input: classNames?.input,
        indicator: classNames?.indicator,
        label: classNames?.label,
        icon: classNames?.icon,
      }}
      styles={{ indicator: styles?.indicator, label: styles?.label }}
    >
      <div className={classNames?.content} style={styles?.content}>
        <span className={classNames?.title} style={styles?.title}>
          {label}
        </span>
        {description && (
          <span className={classNames?.description} style={styles?.description}>
            {description}
          </span>
        )}
      </div>
    </CheckboxHeadless>
  );
}
export interface CheckboxCardOptionConfig
  extends Omit<CheckboxCardProps, "classNames" | "styles"> {
  value: string;
  classNames?: CheckboxCardClassNames;
  styles?: CheckboxCardStyles;
}
export interface CheckboxCardGroupProps {
  options: CheckboxCardOptionConfig[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
  name?: string;
  disabled?: boolean;
  label?: React.ReactNode;
  className?: string;
  classNames?: {
    root?: string;
    groupLabel?: string;
  };
  "aria-label"?: string;
  common?: {
    classNames?: CheckboxCardClassNames;
    styles?: CheckboxCardStyles;
    indicator?: React.ReactNode;
  };
}
const EMPTY_VALUES: string[] = [];
export function CheckboxCardGroup({
  options,
  value,
  defaultValue = EMPTY_VALUES,
  onChange,
  name,
  disabled,
  label,
  className,
  classNames,
  common,
  "aria-label": ariaLabel,
}: CheckboxCardGroupProps) {
  const { selectedSet, handleToggle } = useCheckboxGroupSelection({
    value,
    defaultValue,
    onChange,
    name,
  });
  const labelId = `${React.useId()}-label`;
  return (<div role="group" aria-label={label === undefined ? ariaLabel : undefined} aria-labelledby={label === undefined ? undefined : labelId} className={[classNames?.root, className].filter(Boolean).join(" ") || undefined} onKeyDown={(e) => checkboxGroupArrowNav(e)}>
      {label !== undefined && (
        <span id={labelId} className={classNames?.groupLabel}>
          {label}
        </span>
      )}
      {options.map((option) => (
        <CheckboxCard
          key={option.value}
          id={option.id}
          value={option.value}
          name={name}
          disabled={disabled || option.disabled}
          checked={selectedSet.has(option.value)}
          onCheckedChange={() => handleToggle(option.value)}
          indicator={option.indicator ?? common?.indicator}
          classNames={option.classNames ?? common?.classNames}
          styles={option.styles ?? common?.styles}
          label={option.label}
          description={option.description}
        />
      ))}
    </div>
  );
}
