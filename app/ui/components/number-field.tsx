"use client";
import * as React from "react";
import { Minus } from "./icon-minus";
import { Plus } from "./icon-plus";
import { FormField, type FieldClassNames, type FieldValidateResult } from "./form-field";
import { Field } from "./field";
import { resolveSlotClassName, type SlotClassName } from "../utils/cn";
export interface NumberStepperProps extends Omit<
  React.ComponentProps<"button">,
  "className" | "type"
> {
  className?: string;
  direction?: "up" | "down";
  classNames?: {
    icon?: string;
  };
}
export function NumberStepper({
  className,
  classNames,
  direction = "up",
  children,
  ...props
}: NumberStepperProps) {
  return (
    <button
      aria-label={direction === "up" ? "Increase" : "Decrease"}
      {...props}
      type="button"
      tabIndex={-1}
      className={className}
    >
      {children ??
        (direction === "up" ? (
          <Plus aria-hidden className={classNames?.icon} />
        ) : (
          <Minus aria-hidden className={classNames?.icon} />
        ))}
    </button>
  );
}
export type NumberRootProps = Omit<React.ComponentProps<"input">, "className"> & {
  className?: string;
};
export function NumberRoot(props: NumberRootProps) {
  return <input {...props} />;
}
export function groupThousands(numStr: string): string {
  if (numStr === "" || !/^-?\d+(\.\d*)?$/u.test(numStr)) return numStr;
  const negative = numStr.startsWith("-");
  const body = negative ? numStr.slice(1) : numStr;
  const [intPart, decPart] = body.split(".");
  const grouped = intPart.replaceAll(/\B(?=(\d{3})+(?!\d))/gu, ",");
  return `${negative ? "-" : ""}${grouped}${decPart !== undefined ? `.${decPart}` : ""}`;
}
type NumberCoreOptions = {
  native: boolean;
  positiveInteger: boolean;
  min: number;
  max: number;
  step: number;
  thousands: boolean;
  disabled?: boolean;
  defaultValue: string;
  onValueChange: ((value?: number) => void) | ((value?: string) => void) | undefined;
  controlledValue: string | number | undefined;
  isControlled: boolean;
  rest: Record<string, unknown> & {
    onBlur?: React.FocusEventHandler<HTMLInputElement>;
    onFocus?: React.FocusEventHandler<HTMLInputElement>;
    onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  };
};
export function useNumberCore(opts: NumberCoreOptions) {
  const {
    native,
    positiveInteger,
    min,
    max,
    step,
    thousands,
    disabled,
    defaultValue,
    onValueChange,
    controlledValue,
    isControlled,
    rest,
  } = opts;
  const [uncontrolledValue, setUncontrolledValue] = React.useState<string>(
    String(defaultValue ?? ""),
  );
  const [focused, setFocused] = React.useState(false);
  const nodeRef = React.useRef<HTMLInputElement | null>(null);
  const value = isControlled ? String(controlledValue ?? "") : uncontrolledValue;
  const valueRef = React.useRef(value);
  React.useEffect(() => {
    valueRef.current = value;
  }, [value]);
  const normalize = React.useCallback(
    (str: string): string => {
      const trimmed = str.trim();
      if (trimmed === "") return "";
      let num = parseFloat(trimmed);
      if (Number.isNaN(num)) return "";
      if (positiveInteger) {
        num = Math.floor(num);
        if (num < 0) num = 0;
      }
      if (num < min) num = min;
      if (num > max) num = max;
      return String(num);
    },
    [min, max, positiveInteger],
  );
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
    const raw = e.target.value.replaceAll(",", "");
    if (native) {
      /* 原生路（用户定 2026-12-10）：输入过程不发中间事件——原生对非法中间态（如 "1e"）
         返回空串，统一等失焦归一裁决，避免把受控值打空；合法数字即时发射 */
      if (raw === "" || Number.isNaN(Number(raw))) return;
      emitChange(raw);
      return;
    }
    if (positiveInteger) {
      if (!/^\d*$/u.test(raw)) return;
    } else {
      const regex = /^-?[0-9]*\.?[0-9]*$/u;
      if (!regex.test(raw)) return;
    }
    emitChange(raw);
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setFocused(false);
    /* 原生路失焦读 DOM 现值（非法中间态在 .value 里是空串），text 路读内部真值 */
    const current = native ? e.currentTarget.value : valueRef.current;
    const normalized = normalize(current);
    if (normalized !== current) {
      emitChange(normalized);
    }
    rest.onBlur?.(e);
  };
  const stepDelta = React.useCallback(
    (delta: number) => {
      const current = valueRef.current;
      let currentNum: number;
      if (positiveInteger) {
        currentNum = current === "" ? 0 : parseInt(current, 10);
      } else {
        currentNum = parseFloat(current);
        if (Number.isNaN(currentNum)) currentNum = 0;
      }
      let newNum = currentNum + delta;
      if (positiveInteger) {
        newNum = Math.floor(newNum);
      } else {
        const stepStr = String(step);
        const decimalMatch = stepStr.match(/\.(\d+)$/u);
        const decimalPlaces = decimalMatch ? decimalMatch[1].length : 0;
        const factor = 10 ** decimalPlaces;
        const scaledCurrent = Math.round(currentNum * factor);
        const scaledDelta = delta * factor;
        newNum = (scaledCurrent + scaledDelta) / factor;
      }
      if (newNum < min) newNum = min;
      if (newNum > max) newNum = max;
      emitChange(String(newNum));
    },
    [min, max, positiveInteger, step, emitChange],
  );
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (e.key === "ArrowUp") {
      e.preventDefault();
      stepDelta(step);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      stepDelta(-step);
    }
    rest.onKeyDown?.(e);
  };
  React.useEffect(() => {
    const el = nodeRef.current;
    /* 滚轮步进是 text 路专属（用户定 2026-12-10）：原生 type=number 的滚轮与触发器归浏览器 */
    if (native || !focused || !el) return;
    const onWheel = (e: WheelEvent) => {
      if (disabled || e.deltaY === 0 || el.readOnly) return;
      e.preventDefault();
      stepDelta(e.deltaY < 0 ? step : -step);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [native, disabled, focused, step, stepDelta]);
  const safeMin = Number.isFinite(min) ? min : undefined;
  const safeMax = Number.isFinite(max) ? max : undefined;
  const numValue = value === "" ? undefined : parseFloat(value);
  const valuenow = numValue !== undefined && !Number.isNaN(numValue) ? numValue : undefined;
  const displayValue = thousands && !focused ? groupThousands(value) : value;
  const canDecrement = !disabled && (valuenow ?? 0) > min;
  const canIncrement = !disabled && (valuenow ?? 0) < max;
  const inputProps = native
    ? {
        ...rest,
        type: "number" as const,
        disabled,
        value,
        min,
        max,
        step,
        onChange: handleChange,
        onFocus: (e: React.FocusEvent<HTMLInputElement>) => {
          nodeRef.current = e.currentTarget;
          setFocused(true);
          rest.onFocus?.(e);
        },
        onBlur: handleBlur,
        onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => rest.onKeyDown?.(e),
      }
    : {
        ...rest,
        type: "text" as const,
        inputMode: positiveInteger ? ("numeric" as const) : ("decimal" as const),
        role: "spinbutton" as const,
        disabled,
        value: displayValue,
        onChange: handleChange,
        onFocus: (e: React.FocusEvent<HTMLInputElement>) => {
          nodeRef.current = e.currentTarget;
          setFocused(true);
          rest.onFocus?.(e);
        },
        onBlur: handleBlur,
        onKeyDown: handleKeyDown,
        "aria-valuemin": safeMin,
        "aria-valuemax": safeMax,
        "aria-valuenow": valuenow,
      };
  return { inputProps, stepDelta, canDecrement, canIncrement };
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
  thousands?: boolean;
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
    stepper?: SlotClassName;
    stepperIcon?: string;
  };
  styles?: {
    leading?: React.CSSProperties;
    trailing?: React.CSSProperties;
    root?: React.CSSProperties;
    stepper?: React.CSSProperties;
  };
  disabled?: boolean;
  label?: React.ReactNode;
  variant?: "inline";
  description?: React.ReactNode;
  validate?: (value: string) => FieldValidateResult | Promise<FieldValidateResult>;
  validateTrigger?: "submit" | "change" | "blur";
  fieldClassNames?: FieldClassNames;
  incrementLabel?: string;
  decrementLabel?: string;
  onValueChange?: ((value?: number) => void) | ((value?: string) => void);
};
export function NumberField(props: NumberFieldProps) {
  const {
    positiveInteger = false,
    invalid,
    min = 0,
    max = 999,
    step = 1,
    thousands = false,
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
    incrementLabel = "Increase",
    decrementLabel = "Decrease",
    "data-border": border,
    label,
    variant,
    description,
    validate,
    validateTrigger,
    fieldClassNames,
    ...rest
  } = props;
  const cell = variant === "inline";
  const { inputProps, stepDelta, canDecrement, canIncrement } = useNumberCore({
    native: !cell,
    positiveInteger,
    min,
    max,
    step,
    thousands,
    disabled,
    defaultValue: String(defaultValue ?? ""),
    onValueChange: onValueChange as NumberCoreOptions["onValueChange"],
    controlledValue,
    isControlled: "value" in props,
    rest: rest as Parameters<typeof useNumberCore>[0]["rest"],
  });
  const state = { disabled: disabled ?? false };
  const decrementDisabled = disabled || !canDecrement;
  const incrementDisabled = disabled || !canIncrement;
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
    const stepperDown = (
      <NumberStepper
        direction="down"
        aria-label={decrementLabel}
        disabled={decrementDisabled}
        onClick={() => !decrementDisabled && stepDelta(-step)}
        className={resolveSlotClassName(classNames?.stepper, { disabled: decrementDisabled })}
        classNames={{ icon: classNames?.stepperIcon }}
        style={styles?.stepper}
      />
    );
    const stepperUp = (
      <NumberStepper
        direction="up"
        aria-label={incrementLabel}
        disabled={incrementDisabled}
        onClick={() => !incrementDisabled && stepDelta(step)}
        className={resolveSlotClassName(classNames?.stepper, { disabled: incrementDisabled })}
        classNames={{ icon: classNames?.stepperIcon }}
        style={styles?.stepper}
      />
    );
    const root = (
      <NumberRoot
        {...inputProps}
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
    if (cell) {
      return (
        <div
          data-invalid={invalid || field?.invalid || undefined}
          data-border={border}
          className={className}
          style={style}
        >
          {stepperDown}
          {root}
          {stepperUp}
        </div>
      );
    }
    return (
      <Field
        data-border={border}
        data-invalid={invalid || field?.invalid || undefined}
        disabled={disabled}
        invalid={invalid || field?.invalid}
        filled={String(inputProps.value).length > 0}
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
  if (cell || (label === undefined && description === undefined && validate === undefined)) {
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
