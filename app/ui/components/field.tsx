"use client";
import * as React from "react";

export interface FieldProps
  extends Omit<
    React.ComponentProps<"div">,
    "children" | "prefix" | `data-${string}`
  > {
  children: React.ReactNode;
  [key: `data-${string}`]: string | number | null | undefined | true;
  label?: React.ReactNode;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  filled?: boolean;
  focused?: boolean;
  invalid?: boolean;
  disabled?: boolean;
  classNames?: {
    label?: string;
    prefix?: string;
    suffix?: string;
  };
  styles?: {
    label?: React.CSSProperties;
    prefix?: React.CSSProperties;
    suffix?: React.CSSProperties;
  };
}

const hasNode = (node: React.ReactNode) =>
  node !== undefined && node !== null && node !== false && node !== "";

export interface FieldClassNames {
  root?: string;
  control?: string;
  label?: string;
  labelTop?: string;
  required?: string;
  description?: string;
  error?: string;
}

export type FieldLabelPlacement = "floating" | "top";

export interface FieldStyles {
  label?: React.CSSProperties;
  description?: React.CSSProperties;
  error?: React.CSSProperties;
}

export function useFieldIds(id?: string) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  return {
    id: fieldId,
    labelId: `${fieldId}-label`,
    hintId: `${fieldId}-hint`,
    alertId: `${fieldId}-alert`,
  };
}

export function Field({
  className,
  children,
  label,
  prefix,
  suffix,
  filled,
  focused,
  invalid,
  disabled,
  classNames,
  styles,
  onFocusCapture,
  onBlurCapture,
  ...props
}: FieldProps) {
  const [localFocused, setLocalFocused] = React.useState(false);
  const labeled = hasNode(label);
  const float = labeled && (hasNode(prefix) || Boolean(focused) || localFocused || Boolean(filled));
  return (
    <div
      role="group"
      {...props}
      className={className}
      data-float={float ? "up" : "down"}
      data-labeled={labeled || undefined}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      onFocusCapture={(event) => {
        setLocalFocused(true);
        onFocusCapture?.(event);
      }}
      onBlurCapture={(event) => {
        setLocalFocused(false);
        onBlurCapture?.(event);
      }}
    >
      {labeled ? (
        <span className={classNames?.label} style={styles?.label}>
          {label}
        </span>
      ) : null}
      {hasNode(prefix) ? (
        <span className={classNames?.prefix} style={styles?.prefix}>
          {prefix}
        </span>
      ) : null}
      {children}
      {hasNode(suffix) ? (
        <span className={classNames?.suffix} style={styles?.suffix}>
          {suffix}
        </span>
      ) : null}
    </div>
  );
}

export interface FieldShellProps extends FieldProps {
  required?: boolean;
  description?: React.ReactNode;
  error?: React.ReactNode;
  labelPlacement?: FieldLabelPlacement;
  labelId?: string;
  hintId?: string;
  alertId?: string;
  htmlFor?: string;
  fieldClassNames?: FieldClassNames;
  fieldStyles?: FieldStyles;
}

export function FieldShell({
  required,
  description,
  error,
  labelPlacement = "floating",
  labelId,
  hintId,
  alertId,
  htmlFor,
  label,
  invalid,
  disabled,
  fieldClassNames,
  fieldStyles,
  classNames,
  onFocusCapture,
  onBlurCapture,
  children,
  ...props
}: FieldShellProps) {
  const [focused, setFocused] = React.useState(false);
  const topLabel = labelPlacement === "top";
  const labelNode = hasNode(label) ? (
    <label
      id={labelId}
      htmlFor={htmlFor}
      className={topLabel ? fieldClassNames?.labelTop : fieldClassNames?.label}
      style={fieldStyles?.label}
    >
      {label}
      {required ? (
        <span className={fieldClassNames?.required} aria-hidden>
          {" "}
          *
        </span>
      ) : null}
    </label>
  ) : undefined;
  const showError = Boolean(error) && Boolean(invalid) && !focused;
  return (
    <div
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      data-label-placement={topLabel ? "top" : undefined}
      className={fieldClassNames?.root}
      onFocusCapture={(event) => {
        setFocused(true);
        onFocusCapture?.(event);
      }}
      onBlurCapture={(event) => {
        setFocused(false);
        onBlurCapture?.(event);
      }}
    >
      {topLabel ? labelNode : null}
      <div data-field-control className={fieldClassNames?.control}>
        <Field
          {...props}
          invalid={invalid}
          disabled={disabled}
          label={topLabel ? undefined : labelNode}
          classNames={{ ...classNames, label: labelNode && !topLabel ? undefined : classNames?.label }}
        >
          {children}
          {error ? (
            <div
              role="alert"
              id={alertId}
              aria-hidden={!showError || undefined}
              data-error={showError || undefined}
              className={fieldClassNames?.error}
              style={fieldStyles?.error}
            >
              <span
                data-error={showError || undefined}
                className="inline-block transition-transform duration-sm ease-frame -translate-y-full data-[error=true]:translate-y-0"
              >
                {error}
              </span>
            </div>
          ) : null}
        </Field>
      </div>
      {hasNode(description) ? (
        <small
          id={hintId}
          className={fieldClassNames?.description}
          style={fieldStyles?.description}
          aria-live="polite"
        >
          {description}
        </small>
      ) : null}
    </div>
  );
}
