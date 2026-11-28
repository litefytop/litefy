"use client";
import * as React from "react";
import { Radio as RadioHeadless, useRadioGroupSelection } from "./radio";
import type { RadioProps } from "./radio";

export interface RadioCardClassNames {
  label?: string;
  input?: string;
  indicator?: string;
  content?: string;
  title?: string;
  description?: string;
}
export interface RadioCardStyles {
  label?: React.CSSProperties;
  indicator?: React.CSSProperties;
  content?: React.CSSProperties;
  title?: React.CSSProperties;
  description?: React.CSSProperties;
}
interface RadioCardProps
  extends Omit<RadioProps, "children" | "classNames" | "styles"> {
  label: React.ReactNode;
  description?: React.ReactNode;
  classNames?: RadioCardClassNames;
  styles?: RadioCardStyles;
}
function RadioCard({
  label,
  description,
  classNames,
  styles,
  ...props
}: RadioCardProps) {
  return (
    <RadioHeadless
      {...props}
      classNames={{
        input: classNames?.input,
        indicator: classNames?.indicator,
        label: classNames?.label,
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
    </RadioHeadless>
  );
}
export interface RadioCardOptionConfig
  extends Omit<RadioCardProps, "classNames" | "styles"> {
  value: string;
  classNames?: RadioCardClassNames;
  styles?: RadioCardStyles;
}
export interface RadioCardGroupProps {
  options: RadioCardOptionConfig[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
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
    classNames?: RadioCardClassNames;
    styles?: RadioCardStyles;
    indicator?: React.ReactNode;
  };
}
export function RadioCardGroup({
  options,
  value,
  defaultValue,
  onValueChange,
  name,
  disabled,
  label,
  className,
  classNames,
  common,
  "aria-label": ariaLabel,
}: RadioCardGroupProps) {
  const { value$, handleSelect } = useRadioGroupSelection({
    value,
    defaultValue,
    onValueChange,
    name,
  });
  const labelId = `${React.useId()}-label`;
  return (
    <div
      role="radiogroup"
      aria-label={label === undefined ? ariaLabel : undefined}
      aria-labelledby={label === undefined ? undefined : labelId}
      className={[classNames?.root, className].filter(Boolean).join(" ")}
    >
      {label !== undefined && (
        <span id={labelId} className={classNames?.groupLabel}>
          {label}
        </span>
      )}
      {options.map((option) => (
        <RadioCard
          key={option.value}
          id={option.id}
          value={option.value}
          name={name}
          disabled={disabled || option.disabled}
          checked={value$ === option.value}
          onCheckedChange={() => handleSelect(option.value)}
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
