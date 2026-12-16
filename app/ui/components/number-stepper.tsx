"use client";
import * as React from "react";
import { MinusIcon } from "../icons/icon-minus";
import { PlusIcon } from "../icons/icon-plus";
import { groupThousands, normalizeNumberValue } from "../utils/number-value";
import { resolveSlotClassName, type SlotClassName } from "../utils/cn";
import { TooltipContent, useTooltipWiring } from "./tooltip";

export type StepperButtonProps = Omit<
  React.ComponentProps<"button">,
  "className" | "type"
> & {
  className?: string;
  direction?: "up" | "down";
  classNames?: {
    icon?: string;
  };
};

export function StepperButton({
  className,
  classNames,
  direction = "up",
  children,
  ...props
}: StepperButtonProps) {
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
          <PlusIcon aria-hidden className={classNames?.icon} />
        ) : (
          <MinusIcon aria-hidden className={classNames?.icon} />
        ))}
    </button>
  );
}

export type NumberStepperProps = Omit<
  React.ComponentProps<"input">,
  "className" | "value" | "defaultValue" | "type" | "onChange" | "size"
> & {
  value?: number | string;
  defaultValue?: number | string;
  invalid?: boolean;
  min?: number;
  max?: number;
  step?: number;
  thousands?: boolean;
  positiveInteger?: boolean;
  [key: `data-${string}`]: string | number | null | undefined | true;
  className?: string;
  style?: React.CSSProperties;
  classNames?: {
    root?: SlotClassName;
    stepper?: SlotClassName;
    stepperIcon?: string;
    hint?: string;
    hintKey?: string;
  };
  styles?: {
    root?: React.CSSProperties;
    stepper?: React.CSSProperties;
  };
  disabled?: boolean;
  incrementLabel?: string;
  decrementLabel?: string;
  onValueChange?: ((value?: number) => void) | ((value?: string) => void);
};

export function NumberStepper(props: NumberStepperProps) {
  const {
    positiveInteger = false,
    invalid,
    min = 0,
    max = 999,
    step = 1,
    thousands = false,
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
    ...rest
  } = props;
  const isControlled = "value" in props;
  const [uncontrolledValue, setUncontrolledValue] = React.useState<string>(
    String(defaultValue ?? ""),
  );
  const [focused, setFocused] = React.useState(false);
  const nodeRef = React.useRef<HTMLInputElement | null>(null);
  const value = isControlled ? String(controlledValue ?? "") : uncontrolledValue;
  const valueRef = React.useRef(value);
  const uid = React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "");
  const hintId = `kbd-hint-${uid}`;
  const hintAnchor = `--kbd-hint-${uid}`;
  const hintWiring = useTooltipWiring({ popoverId: hintId, anchorName: hintAnchor, delay: 0 });
  const hintDescribedBy =
    [hintId, rest["aria-describedby"]].filter(Boolean).join(" ") || undefined;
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
    const raw = e.target.value.replaceAll(",", "");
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
    hintWiring.blur();
    const normalized = normalizeNumberValue(valueRef.current, { positiveInteger, min, max });
    if (normalized !== valueRef.current) {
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
    if (!focused || !el) return;
    const onWheel = (e: WheelEvent) => {
      if (disabled || e.deltaY === 0 || el.readOnly) return;
      e.preventDefault();
      stepDelta(e.deltaY < 0 ? step : -step);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [disabled, focused, step, stepDelta]);
  const safeMin = Number.isFinite(min) ? min : undefined;
  const safeMax = Number.isFinite(max) ? max : undefined;
  const numValue = value === "" ? undefined : parseFloat(value);
  const valuenow = numValue !== undefined && !Number.isNaN(numValue) ? numValue : undefined;
  const displayValue = thousands && !focused ? groupThousands(value) : value;
  const canDecrement = !disabled && (valuenow ?? 0) > min;
  const canIncrement = !disabled && (valuenow ?? 0) < max;
  const state = { disabled: disabled ?? false };
  const decrementDisabled = disabled || !canDecrement;
  const incrementDisabled = disabled || !canIncrement;
  return (
    <div
      data-invalid={invalid || undefined}
      data-border={border}
      className={className}
      style={style}
    >
      <StepperButton
        direction="down"
        aria-label={decrementLabel}
        disabled={decrementDisabled}
        onClick={() => !decrementDisabled && stepDelta(-step)}
        className={resolveSlotClassName(classNames?.stepper, { disabled: decrementDisabled })}
        classNames={{ icon: classNames?.stepperIcon }}
        style={styles?.stepper}
      />
      <input
        {...rest}
        type="text"
        inputMode={positiveInteger ? "numeric" : "decimal"}
        role="spinbutton"
        disabled={disabled}
        value={displayValue}
        onChange={handleChange}
        onFocus={(e: React.FocusEvent<HTMLInputElement>) => {
          nodeRef.current = e.currentTarget;
          setFocused(true);
          rest.onFocus?.(e);
          if (e.currentTarget.matches(":focus-visible")) hintWiring.focus();
        }}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        aria-valuemin={safeMin}
        aria-valuemax={safeMax}
        aria-valuenow={valuenow}
        aria-describedby={hintDescribedBy}
        className={resolveSlotClassName(classNames?.root, state)}
        style={styles?.root}
      />
      <StepperButton
        direction="up"
        aria-label={incrementLabel}
        disabled={incrementDisabled}
        onClick={() => !incrementDisabled && stepDelta(step)}
        className={resolveSlotClassName(classNames?.stepper, { disabled: incrementDisabled })}
        classNames={{ icon: classNames?.stepperIcon }}
        style={styles?.stepper}
      />
      <span
        aria-hidden
        data-anchor-name={hintAnchor}
        className="pointer-events-none absolute left-1/2 top-0 size-0"
      />
      <TooltipContent
        id={hintId}
        anchorName={hintAnchor}
        delay={0}
        aria-hidden
        data-float-side="top"
        data-float-align="center"
        data-float-gap={8}
        className={classNames?.hint}
      >
        <kbd className={classNames?.hintKey}>↑</kbd>
        <kbd className={classNames?.hintKey}>↓</kbd>
        <span>Step</span>
      </TooltipContent>
    </div>
  );
}
