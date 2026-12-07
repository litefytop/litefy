import * as React from "react";
import { Field, type FieldClassNames, type FieldValidateResult } from "./form";

export type TextareaProps = Omit<React.ComponentProps<"textarea">, "className"> & {
  value?: string;
  className?: string;
  invalid?: boolean;
  label?: React.ReactNode;
  description?: React.ReactNode;
  validate?: (value: string) => FieldValidateResult | Promise<FieldValidateResult>;
  validateTrigger?: "submit" | "change" | "blur";
  fieldClassNames?: FieldClassNames;
  [key: `data-${string}`]: string | number | null | undefined | true;
};

export function Textarea({
  className,
  invalid,
  ref,
  label,
  description,
  validate,
  validateTrigger,
  fieldClassNames,
  ...props
}: TextareaProps) {
  const autoId = React.useId();
  const compose = (field?: { id: string; name: string; describedBy: string | undefined; invalid: boolean; label: React.ReactNode }) => (
    <>
      {field?.label}
      <textarea
        {...props}
        ref={ref}
        id={field?.id ?? props.id ?? autoId}
        name={field?.name ?? props.name}
        placeholder={props.placeholder ?? " "}
        aria-describedby={field?.describedBy ?? props["aria-describedby"]}
        aria-invalid={invalid || field?.invalid || undefined}
        data-invalid={invalid || field?.invalid || undefined}
        className={className}
      />
    </>
  );
  if (label === undefined && description === undefined && validate === undefined) {
    return compose();
  }
  return (
    <Field
      name={props.name ?? ""}
      label={label}
      description={description}
      required={props.required}
      validate={validate}
      validateTrigger={validateTrigger}
      fieldClassNames={fieldClassNames}
    >
      {(f) => compose({ id: f.id, name: f.name, describedBy: f.describedBy, invalid: f.invalid, label: f.label })}
    </Field>
  );
}
