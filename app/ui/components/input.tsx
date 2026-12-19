import * as React from "react";
import { FieldShell, useFieldIds, type FieldClassNames, type FieldLabelPlacement } from "./field";
import { warnUnstyled } from "../utils/unstyled-warning";

export type InputProps = Omit<React.ComponentProps<"input">, "type" | "className"> & {
  type?: "text" | "email" | "url" | "tel" | "search";
  value?: string;
  className?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  invalid?: boolean;
  label?: React.ReactNode;
  labelPlacement?: FieldLabelPlacement;
  description?: React.ReactNode;
  error?: React.ReactNode;
  fieldClassNames?: FieldClassNames;
  [key: `data-${string}`]: string | number | null | undefined | true;
  classNames?: {
    field?: string;
    leading?: string;
    trailing?: string;
    root?: string;
  };
  styles?: {
    leading?: React.CSSProperties;
    trailing?: React.CSSProperties;
    root?: React.CSSProperties;
  };
};

export type InputLeadingProps = Omit<React.ComponentProps<"span">, "className"> & {
  [key: `data-${string}`]: string | number | null | undefined | true;
  className?: string;
};
export function InputLeading(props: InputLeadingProps) {
  return <span data-field-leading="" {...props} />;
}
export type InputRootProps = Omit<React.ComponentProps<"input">, "className"> & {
  className?: string;
};
export function InputRoot(props: InputRootProps) {
  const autoId = React.useId();
  const id = props.id ?? autoId;
  return <input {...props} id={id} />;
}
export type InputTrailingProps = Omit<React.ComponentProps<"span">, "className"> & {
  [key: `data-${string}`]: string | number | null | undefined | true;
  className?: string;
};
export function InputTrailing(props: InputTrailingProps) {
  return <span data-field-trailing="" {...props} />;
}

export function Input({
  classNames,
  styles,
  leading,
  trailing,
  invalid,
  error,
  className,
  style,
  ref,
  "data-border": border,
  label,
  labelPlacement,
  description,
  fieldClassNames,
  onInput,
  ...props
}: InputProps) {
  const [uncontrolledFilled, setUncontrolledFilled] = React.useState(
    () => String(props.defaultValue ?? "").length > 0,
  );
  const filled = props.value !== undefined ? String(props.value).length > 0 : uncontrolledFilled;
  const handleInput: React.InputEventHandler<HTMLInputElement> = (event) => {
    setUncontrolledFilled(event.currentTarget.value.length > 0);
    onInput?.(event);
  };
  const ids = useFieldIds(props.id);
  const fieldClassName = [classNames?.field, className].filter(Boolean).join(" ") || undefined;
  warnUnstyled("Input", fieldClassName);
  const describedBy = error
    ? ids.alertId
    : description !== undefined
      ? ids.hintId
      : props["aria-describedby"];
  return (
    <FieldShell
      data-border={border}
      disabled={props.disabled}
      invalid={invalid}
      filled={filled}
      label={label}
      labelPlacement={labelPlacement}
      description={description}
      error={error}
      required={props.required}
      htmlFor={ids.id}
      labelId={ids.labelId}
      hintId={ids.hintId}
      alertId={ids.alertId}
      fieldClassNames={fieldClassNames}
      prefix={
        leading ? (
          <InputLeading className={classNames?.leading} style={styles?.leading}>
            {leading}
          </InputLeading>
        ) : undefined
      }
      suffix={
        trailing ? (
          <InputTrailing className={classNames?.trailing} style={styles?.trailing}>
            {trailing}
          </InputTrailing>
        ) : undefined
      }
      className={fieldClassName}
      style={style}
    >
      <InputRoot
        {...props}
        ref={ref}
        onInput={handleInput}
        id={ids.id}
        placeholder={label !== undefined && labelPlacement !== "top" ? undefined : props.placeholder}
        autoComplete={
          props.autoComplete ??
          (props.type === "email"
            ? "email"
            : props.type === "tel"
              ? "tel"
              : props.type === "url"
                ? "url"
                : props.type === "search"
                  ? "search"
                  : "off")
        }
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        data-invalid={invalid || undefined}
        className={classNames?.root}
        style={styles?.root}
      />
    </FieldShell>
  );
}
