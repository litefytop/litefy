"use client";
import * as React from "react";
import { Radio as RadioHeadless, useRadioGroupSelection } from "./radio";
import type { RadioProps } from "./radio";
import {
  Checkbox as CheckboxHeadless,
  checkboxGroupArrowNav,
  useCheckboxGroupSelection,
} from "./checkbox";
import type { CheckboxClassNames, CheckboxProps } from "./checkbox";

export interface CardSelectClassNames extends CheckboxClassNames {
  content?: string;
  title?: string;
  description?: string;
}
export interface CardSelectStyles {
  label?: React.CSSProperties;
  indicator?: React.CSSProperties;
  content?: React.CSSProperties;
  title?: React.CSSProperties;
  description?: React.CSSProperties;
}
function CardBody({
  label,
  description,
  classNames,
  styles,
}: {
  label: React.ReactNode;
  description?: React.ReactNode;
  classNames?: CardSelectClassNames;
  styles?: CardSelectStyles;
}) {
  return (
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
  );
}

export interface CardSelectProps
  extends Omit<CheckboxProps, "children" | "lineThrough" | "indicator" | "classNames" | "styles"> {
  label: React.ReactNode;
  description?: React.ReactNode;
  classNames?: CardSelectClassNames;
  styles?: CardSelectStyles;
}
export function CardSelect({
  label,
  description,
  classNames,
  styles,
  ...props
}: CardSelectProps) {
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
      <CardBody
        label={label}
        description={description}
        classNames={classNames}
        styles={styles}
      />
    </CheckboxHeadless>
  );
}

interface CardSelectOptionItemProps {
  label: React.ReactNode;
  description?: React.ReactNode;
  classNames?: CardSelectClassNames;
  styles?: CardSelectStyles;
}
function SingleCardItem({
  label,
  description,
  classNames,
  styles,
  ...props
}: CardSelectOptionItemProps & Omit<RadioProps, "children" | "indicator" | "classNames" | "styles">) {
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
      <CardBody
        label={label}
        description={description}
        classNames={classNames}
        styles={styles}
      />
    </RadioHeadless>
  );
}
function MultipleCardItem({
  label,
  description,
  classNames,
  styles,
  ...props
}: CardSelectOptionItemProps & Omit<CheckboxProps, "children" | "lineThrough" | "indicator" | "classNames" | "styles">) {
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
      <CardBody
        label={label}
        description={description}
        classNames={classNames}
        styles={styles}
      />
    </CheckboxHeadless>
  );
}

export interface CardSelectOptionConfig {
  label: React.ReactNode;
  description?: React.ReactNode;
  value: string;
  disabled?: boolean;
  id?: string;
  classNames?: CardSelectClassNames;
  styles?: CardSelectStyles;
}
interface CardSelectGroupBaseProps {
  options: CardSelectOptionConfig[];
  disabled?: boolean;
  label?: React.ReactNode;
  className?: string;
  classNames?: {
    root?: string;
    groupLabel?: string;
  };
  "aria-label"?: string;
  common?: {
    classNames?: CardSelectClassNames;
    styles?: CardSelectStyles;
  };
}
export interface CardSelectSingleGroupProps extends CardSelectGroupBaseProps {
  mode?: "single";
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
}
export interface CardSelectMultipleGroupProps extends CardSelectGroupBaseProps {
  mode: "multiple";
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
  name?: string;
}
export type CardSelectGroupProps =
  | CardSelectSingleGroupProps
  | CardSelectMultipleGroupProps;

function SingleCardGroup({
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
}: CardSelectSingleGroupProps) {
  const { value$, handleSelect } = useRadioGroupSelection({
    value,
    defaultValue,
    onValueChange,
    name,
  });
  const labelId = `${React.useId()}-label`;
  // name 缺省时生成唯一 name：原生 radio 分组按「同 form owner + 同 name」划分，
  // 无 form 时是文档级——多组同名会让组间受控回写与原生互斥互相覆盖（点击被吞）。
  // 方向键导航只要求组内共享 name，不依赖具体取值。
  const autoName = React.useId();
  const groupName = name ?? autoName;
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
        <SingleCardItem
          key={option.value}
          id={option.id}
          value={option.value}
          name={groupName}
          disabled={disabled || option.disabled}
          checked={value$ === option.value}
          onCheckedChange={() => handleSelect(option.value)}
          classNames={option.classNames ?? common?.classNames}
          styles={option.styles ?? common?.styles}
          label={option.label}
          description={option.description}
        />
      ))}
    </div>
  );
}

const EMPTY_VALUES: string[] = [];
function MultipleCardGroup({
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
}: CardSelectMultipleGroupProps) {
  const { selectedSet, handleToggle } = useCheckboxGroupSelection({
    value,
    defaultValue,
    onChange,
    name,
  });
  const labelId = `${React.useId()}-label`;
  return (
    <div
      role="group"
      aria-label={label === undefined ? ariaLabel : undefined}
      aria-labelledby={label === undefined ? undefined : labelId}
      className={[classNames?.root, className].filter(Boolean).join(" ") || undefined}
      onKeyDown={checkboxGroupArrowNav}
    >
      {label !== undefined && (
        <span id={labelId} className={classNames?.groupLabel}>
          {label}
        </span>
      )}
      {options.map((option) => (
        <MultipleCardItem
          key={option.value}
          id={option.id}
          value={option.value}
          name={name}
          disabled={disabled || option.disabled}
          checked={selectedSet.has(option.value)}
          onCheckedChange={() => handleToggle(option.value)}
          classNames={option.classNames ?? common?.classNames}
          styles={option.styles ?? common?.styles}
          label={option.label}
          description={option.description}
        />
      ))}
    </div>
  );
}

export function CardSelectGroup(props: CardSelectGroupProps) {
  if (props.mode === "multiple") {
    return <MultipleCardGroup {...props} />;
  }
  return <SingleCardGroup {...props} />;
}
