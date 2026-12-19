import * as React from "react";
import { FieldShell, useFieldIds, type FieldClassNames, type FieldLabelPlacement } from "./field";

export type TextareaProps = Omit<React.ComponentProps<"textarea">, "className"> & {
  value?: string;
  className?: string;
  invalid?: boolean;
  label?: React.ReactNode;
  labelPlacement?: FieldLabelPlacement;
  description?: React.ReactNode;
  error?: React.ReactNode;
  fieldClassNames?: FieldClassNames;
  [key: `data-${string}`]: string | number | null | undefined | true;
  classNames?: { field?: string; root?: string };
};

export function Textarea({
  className,
  classNames,
  invalid,
  error,
  ref,
  label,
  labelPlacement,
  description,
  fieldClassNames,
  onInput,
  ...props
}: TextareaProps) {
  const [uncontrolledFilled, setUncontrolledFilled] = React.useState(
    () => String(props.defaultValue ?? "").length > 0,
  );
  const filled = props.value !== undefined ? String(props.value).length > 0 : uncontrolledFilled;
  const handleInput: React.InputEventHandler<HTMLTextAreaElement> = (event) => {
    setUncontrolledFilled(event.currentTarget.value.length > 0);
    onInput?.(event);
  };
  const ids = useFieldIds(props.id);
  const describedBy = error
    ? ids.alertId
    : description !== undefined
      ? ids.hintId
      : props["aria-describedby"];
  return (
    <FieldShell
      htmlFor={ids.id}
      labelId={ids.labelId}
      hintId={ids.hintId}
      alertId={ids.alertId}
      label={label}
      labelPlacement={labelPlacement}
      description={description}
      error={error}
      invalid={invalid}
      filled={filled}
      required={props.required}
      disabled={props.disabled}
      fieldClassNames={fieldClassNames}
      className={classNames?.field}
    >
      <textarea
        {...props}
        ref={ref}
        id={ids.id}
        onInput={handleInput}
        placeholder={label !== undefined && labelPlacement !== "top" ? undefined : props.placeholder}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        data-invalid={invalid || undefined}
        className={[classNames?.root, className].filter(Boolean).join(" ") || undefined}
      />
    </FieldShell>
  );
}