"use client";
import * as React from "react";
import { Checkbox } from "./checkbox";
import type { CheckboxClassNames, CheckboxProps } from "./checkbox";
import { Radio } from "./radio";
import type { RadioProps } from "./radio";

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
    <Checkbox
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
    </Checkbox>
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

const EMPTY_VALUES: string[] = [];

function checkedValuesOf(root: HTMLElement | null): string[] {
  return root
    ? Array.from(root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]:checked')).map(
        (el) => el.value,
      )
    : [];
}

export function CardSelectGroup(props: CardSelectGroupProps) {
  const { options, disabled, label, className, classNames, common, "aria-label": ariaLabel } = props;
  const multiple = props.mode === "multiple";
  const autoName = React.useId();
  const name = props.name ?? autoName;
  const labelId = `${React.useId()}-label`;
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [innerValue, setInnerValue] = React.useState<string | undefined>(
    props.mode === "multiple" ? undefined : props.defaultValue,
  );
  const handleChange = (value: string, checked: boolean) => {
    if (props.mode !== "multiple") {
      if (!checked) return;
      if (props.value === undefined) setInnerValue(value);
      props.onValueChange?.(value);
      return;
    }
    if (props.value !== undefined) {
      const next = checked
        ? [...props.value, value]
        : props.value.filter((item) => item !== value);
      props.onChange?.(next);
      return;
    }
    props.onChange?.(checkedValuesOf(rootRef.current));
  };
  const isChecked = (value: string): boolean => {
    if (multiple) {
      return props.value !== undefined
        ? props.value.includes(value)
        : (props.defaultValue ?? EMPTY_VALUES).includes(value);
    }
    return (props.value !== undefined ? props.value : innerValue) === value;
  };
  return (
    <div
      ref={rootRef}
      role={multiple ? "group" : "radiogroup"}
      aria-label={label === undefined ? ariaLabel : undefined}
      aria-labelledby={label === undefined ? undefined : labelId}
      className={[classNames?.root, className].filter(Boolean).join(" ") || undefined}
    >
      {label !== undefined && (
        <span id={labelId} className={classNames?.groupLabel}>
          {label}
        </span>
      )}
      {options.map((option) => {
        const optionClassNames = option.classNames ?? common?.classNames;
        const optionStyles = option.styles ?? common?.styles;
        const stateProps = multiple
          ? props.value !== undefined
            ? { checked: props.value.includes(option.value) }
            : { defaultChecked: isChecked(option.value) }
          : { checked: isChecked(option.value) };
        const body = (
          <CardBody
            label={option.label}
            description={option.description}
            classNames={optionClassNames}
            styles={optionStyles}
          />
        );
        if (multiple) {
          return (
            <Checkbox
              key={option.value}
              id={option.id}
              value={option.value}
              name={name}
              disabled={disabled || option.disabled}
              {...stateProps}
              onCheckedChange={(checked) => handleChange(option.value, checked)}
              classNames={{
                input: optionClassNames?.input,
                indicator: optionClassNames?.indicator,
                label: optionClassNames?.label,
                icon: optionClassNames?.icon,
              }}
              styles={{ indicator: optionStyles?.indicator, label: optionStyles?.label }}
            >
              {body}
            </Checkbox>
          );
        }
        const radioProps: RadioProps = {
          id: option.id,
          value: option.value,
          name,
          disabled: disabled || option.disabled,
          ...stateProps,
          onCheckedChange: (checked) => handleChange(option.value, checked),
          classNames: {
            input: optionClassNames?.input,
            indicator: optionClassNames?.indicator,
            label: optionClassNames?.label,
          },
          styles: { indicator: optionStyles?.indicator, label: optionStyles?.label },
        };
        return (
          <Radio key={option.value} {...radioProps}>
            {body}
          </Radio>
        );
      })}
    </div>
  );
}