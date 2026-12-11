"use client";
import * as React from "react";
import { FormField, type FieldClassNames, type FieldValidateResult } from "./form-field";
import { Field } from "./field";
import { normalizeNumberValue } from "../utils/number-value";
import { resolveSlotClassName, type SlotClassName } from "../utils/cn";

export type NumberRootProps = Omit<React.ComponentProps<"input">, "className"> & {
  className?: string;
};
export function NumberRoot(props: NumberRootProps) {
  return <input {...props} />;
}

export type NumberFieldProps = Omit<
  React.ComponentProps<"input">,
  "className" | "value" | "defaultValue" | "type" | "onChange" | "size" | "prefix"
> & {
  value?: number | string;
  defaultValue?: number | string;
  invalid?: boolean;
  min?: number;
  max?: number;
  step?: number;
  positiveInteger?: boolean;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  [key: `data-${string}`]: string | number | null | undefined | true;
  className?: string;
  style?: React.CSSProperties;
  classNames?: {
    leading?: string;
    trailing?: string;
    root?: SlotClassName;
  };
  styles?: {
    leading?: React.CSSProperties;
    trailing?: React.CSSProperties;
    root?: React.CSSProperties;
  };
  disabled?: boolean;
  label?: React.ReactNode;
  description?: React.ReactNode;
  validate?: (value: string) => FieldValidateResult | Promise<FieldValidateResult>;
  validateTrigger?: "submit" | "change" | "blur";
  fieldClassNames?: FieldClassNames;
  onValueChange?: ((value?: number) => void) | ((value?: string) => void);
};

export function NumberField(props: NumberFieldProps) {
  const {
    positiveInteger = false,
    invalid,
    min = 0,
    max = 999,
    step = 1,
    prefix,
    suffix,
    className,
    style,
    classNames,
    styles,
    disabled,
    defaultValue = "",
    onValueChange,
    value: controlledValue,
    "data-border": border,
    label,
    description,
    validate,
    validateTrigger,
    fieldClassNames,
    ...rest
  } = props;
  const isControlled = "value" in props;
  const [uncontrolledValue, setUncontrolledValue] = React.useState<string>(
    String(defaultValue ?? ""),
  );
  const value = isControlled ? String(controlledValue ?? "") : uncontrolledValue;
  const valueRef = React.useRef(value);
  React.useEffect(() => {
    valueRef.current = value;
  }, [value]);
  const emitChange = React.useCallback(
    (newRawValue: string) => {
      if (disabled) return;
      valueRef.current = newRawValue;
      if (!isControlled) {
        setUncontrolledValue(newRawValue);
      }
      if (positiveInteger) {
        const num = newRawValue === "" ? undefined : parseInt(newRawValue, 10);
        (onValueChange as (value?: number) => void)?.(num);
      } else {
        const val = newRawValue === "" ? undefined : newRawValue;
        (onValueChange as (value?: string) => void)?.(val);
      }
    },
    [disabled, isControlled, positiveInteger, onValueChange],
  );
  /* 原生路（用户定 2026-12-10）：输入过程不发中间事件——原生对非法中间态（如 "1e"）
     返回空串，统一等失焦归一裁决，避免把受控值打空；合法数字即时发射 */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw === "" || Number.isNaN(Number(raw))) return;
    emitChange(raw);
  };
  /* 失焦归一读 DOM 现值（非法中间态在 .value 里是空串） */
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const current = e.currentTarget.value;
    const normalized = normalizeNumberValue(current, { positiveInteger, min, max });
    if (normalized !== current) {
      emitChange(normalized);
    }
    rest.onBlur?.(e);
  };
  const state = { disabled: disabled ?? false };
  const composeBox = (field?: {
    id: string;
    name: string;
    describedBy: string | undefined;
    invalid: boolean;
    label: React.ReactNode;
    labeled?: boolean;
  }) => {
    const describedBy =
      [field?.describedBy, rest["aria-describedby"]].filter(Boolean).join(" ") || undefined;
    const root = (
      <NumberRoot
        {...rest}
        type="number"
        disabled={disabled}
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={handleChange}
        onFocus={rest.onFocus}
        onBlur={handleBlur}
        onKeyDown={rest.onKeyDown}
        id={field?.id ?? rest.id}
        name={field?.name ?? rest.name}
        placeholder={field?.labeled ? undefined : rest.placeholder}
        aria-describedby={describedBy}
        aria-invalid={invalid || field?.invalid}
        data-invalid={invalid || field?.invalid || undefined}
        className={resolveSlotClassName(classNames?.root, state)}
        style={styles?.root}
      />
    );
    return (
      <Field
        data-border={border}
        data-invalid={invalid || field?.invalid || undefined}
        disabled={disabled}
        invalid={invalid || field?.invalid}
        filled={String(value).length > 0}
        label={field?.labeled ? field.label : undefined}
        prefix={prefix}
        suffix={suffix}
        className={className}
        style={style}
        classNames={{ prefix: classNames?.leading, suffix: classNames?.trailing }}
        styles={{ prefix: styles?.leading, suffix: styles?.trailing }}
      >
        {root}
      </Field>
    );
  };
  if (label === undefined && description === undefined && validate === undefined) {
    return composeBox();
  }
  return (
    <FormField
      name={rest.name ?? ""}
      label={label}
      description={description}
      required={rest.required}
      validate={validate}
      validateTrigger={validateTrigger}
      fieldClassNames={fieldClassNames}
    >
      {(f) =>
        composeBox({
          id: f.id,
          name: f.name,
          describedBy: f.describedBy,
          invalid: f.invalid,
          label: f.label,
          labeled: f.labeled,
        })
      }
    </FormField>
  );
}
