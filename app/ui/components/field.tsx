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
  required?: string;
  description?: string;
  error?: string;
}

export interface FieldStyles {
  label?: React.CSSProperties;
  description?: React.CSSProperties;
  error?: React.CSSProperties;
}

/** 字段 id 组：控件自己拥有，label / 描述 / 错误行共用同一根。 */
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
  labelId?: string;
  hintId?: string;
  alertId?: string;
  htmlFor?: string;
  fieldClassNames?: FieldClassNames;
  fieldStyles?: FieldStyles;
}

/* 字段壳（用户定 2026-12-15）：label / 描述 / 错误覆层的排版与无障碍接线。纯展示，不认识表单、
   不做校验——校验状态由 FormField 经 render-prop 落成 invalid / error 两个普通 props，
   控件只依赖 ./field 这一层，不引 ./form。 */
/* 错误覆层（用户定 2026-12-15）：不设独立错误行——错误文案作为 Field 的最后一个孩子
   （inset-0 锚进字段根，与浮动标签 / suffix 覆层同车道），整面盖住值区顶替内容；
   聚焦期间 aria-hidden + opacity 归零，看一眼即走，不留常驻错误字段。 */
export function FieldShell({
  required,
  description,
  error,
  labelId,
  hintId,
  alertId,
  htmlFor,
  label,
  invalid,
  fieldClassNames,
  fieldStyles,
  classNames,
  onFocusCapture,
  onBlurCapture,
  children,
  ...props
}: FieldShellProps) {
  const [focused, setFocused] = React.useState(false);
  const labelNode = hasNode(label) ? (
    <label
      id={labelId}
      htmlFor={htmlFor}
      className={fieldClassNames?.label}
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
      <div data-field-control className={fieldClassNames?.control}>
        <Field
          {...props}
          invalid={invalid}
          label={labelNode}
          classNames={{ ...classNames, label: labelNode ? undefined : classNames?.label }}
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
