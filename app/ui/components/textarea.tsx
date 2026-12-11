import * as React from "react";
import { FormField, type FieldClassNames, type FieldValidateResult } from "./form-field";
import { Field } from "./field";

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
  classNames?: { field?: string; root?: string };
};

export function Textarea({
  className,
  classNames,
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
  const composeField = (
    field?: {
      id: string;
      name: string;
      describedBy: string | undefined;
      invalid: boolean;
      label: React.ReactNode;
      labeled?: boolean;
    },
  ) => (
    <Field
      data-invalid={invalid || field?.invalid || props["data-invalid"] || undefined}
      disabled={props.disabled}
      invalid={invalid || field?.invalid}
      label={field?.labeled ? field.label : undefined}
      className={classNames?.field}
    >
      <textarea
        {...props}
        ref={ref}
        id={field?.id ?? props.id ?? autoId}
        name={field?.name ?? props.name}
        placeholder={field?.labeled ? undefined : props.placeholder}
        aria-describedby={field?.describedBy ?? props["aria-describedby"]}
        aria-invalid={invalid || field?.invalid || undefined}
        data-invalid={invalid || field?.invalid || undefined}
        className={[classNames?.root, className].filter(Boolean).join(" ") || undefined}
      />
    </Field>
  );
  if (label === undefined && description === undefined && validate === undefined) {
    return composeField();
  }
  return (
    <FormField
      name={props.name ?? ""}
      label={label}
      description={description}
      required={props.required}
      validate={validate}
      validateTrigger={validateTrigger}
      fieldClassNames={fieldClassNames}
    >
      {(f) =>
        composeField({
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
