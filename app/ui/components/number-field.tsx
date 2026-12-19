"use client";
import * as React from "react";
import { FieldShell, useFieldIds, type FieldClassNames, type FieldLabelPlacement } from "./field";
import { normalizeNumberValue } from "../utils/number-value";
import { resolveSlotClassName, type SlotClassName } from "../utils/cn";
import { TooltipContent, useTooltipWiring } from "./tooltip";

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
    hint?: string;
    hintKey?: string;
  };
  styles?: {
    leading?: React.CSSProperties;
    trailing?: React.CSSProperties;
    root?: React.CSSProperties;
  };
  disabled?: boolean;
  label?: React.ReactNode;
  labelPlacement?: FieldLabelPlacement;
  description?: React.ReactNode;
  error?: React.ReactNode;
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
    labelPlacement,
    description,
    error,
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
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw === "") {
      const inputType = (e.nativeEvent as InputEvent).inputType ?? "";
      if (inputType.startsWith("delete") || inputType === "insertFromPaste") {
        emitChange(raw);
      }
      return;
    }
    if (Number.isNaN(Number(raw))) return;
    emitChange(raw);
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const current = e.currentTarget.value;
    const normalized = normalizeNumberValue(current, { positiveInteger, min, max });
    if (normalized !== current) {
      emitChange(normalized);
    }
    rest.onBlur?.(e);
  };
  const state = { disabled: disabled ?? false };
  const ids = useFieldIds(rest.id);
  const uid = React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "");
  const hintId = `kbd-hint-${uid}`;
  const hintAnchor = `--kbd-hint-${uid}`;
  const hintWiring = useTooltipWiring({ popoverId: hintId, anchorName: hintAnchor, delay: 0 });
  const describedBy =
    [
      error ? ids.alertId : description !== undefined ? ids.hintId : undefined,
      hintId,
      rest["aria-describedby"],
    ]
      .filter(Boolean)
      .join(" ") || undefined;
  return (
    <FieldShell
      data-border={border}
      htmlFor={ids.id}
      labelId={ids.labelId}
      hintId={ids.hintId}
      alertId={ids.alertId}
      label={label}
      labelPlacement={labelPlacement}
      description={description}
      error={error}
      invalid={invalid}
      required={rest.required}
      fieldClassNames={fieldClassNames}
      disabled={disabled}
      filled={String(value).length > 0}
      prefix={prefix}
      suffix={suffix}
      className={className}
      style={style}
      classNames={{ prefix: classNames?.leading, suffix: classNames?.trailing }}
      styles={{ prefix: styles?.leading, suffix: styles?.trailing }}
    >
      <NumberRoot
        {...rest}
        type="number"
        disabled={disabled}
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={handleChange}
        onFocus={(e: React.FocusEvent<HTMLInputElement>) => {
          rest.onFocus?.(e);
          if (e.currentTarget.matches(":focus-visible")) hintWiring.focus();
        }}
        onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
          hintWiring.blur();
          handleBlur(e);
        }}
        onKeyDown={rest.onKeyDown}
        id={ids.id}
        placeholder={label !== undefined && labelPlacement !== "top" ? undefined : rest.placeholder}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        data-invalid={invalid || undefined}
        className={resolveSlotClassName(classNames?.root, state)}
        style={styles?.root}
      />
      <span
        aria-hidden
        data-anchor-name={hintAnchor}
        className="pointer-events-none absolute right-0 top-0 size-0"
      />
      <TooltipContent
        id={hintId}
        anchorName={hintAnchor}
        delay={0}
        aria-hidden
        data-float-side="top"
        data-float-align="end"
        data-float-gap={8}
        className={classNames?.hint}
      >
        <kbd className={classNames?.hintKey}>↑</kbd>
        <kbd className={classNames?.hintKey}>↓</kbd>
        <span>Step</span>
      </TooltipContent>
    </FieldShell>
  );
}
