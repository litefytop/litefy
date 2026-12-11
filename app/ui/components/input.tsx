import * as React from "react";
import { FormField, type FieldClassNames, type FieldValidateResult } from "./form-field";
import { Field } from "./field";

export type InputProps = Omit<React.ComponentProps<"input">, "type" | "className"> & {
  type?: "text" | "email" | "url" | "tel" | "search";
  value?: string;
  className?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  invalid?: boolean;
  label?: React.ReactNode;
  description?: React.ReactNode;
  validate?: (value: string) => FieldValidateResult | Promise<FieldValidateResult>;
  validateTrigger?: "submit" | "change" | "blur";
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
  className,
  style,
  ref,
  "data-border": border,
  label,
  description,
  validate,
  validateTrigger,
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
  const composeField = (field?: {
    id: string;
    name: string;
    describedBy: string | undefined;
    invalid: boolean;
    label: React.ReactNode;
    labeled?: boolean;
  }) => (
    <Field
      data-border={border}
      data-invalid={invalid || field?.invalid || props["data-invalid"] || undefined}
      disabled={props.disabled}
      invalid={invalid || field?.invalid}
      filled={filled}
      label={field?.labeled ? field.label : undefined}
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
      className={[classNames?.field, className].filter(Boolean).join(" ") || undefined}
      style={style}
    >
      <InputRoot
        {...props}
        ref={ref}
        onInput={handleInput}
        id={field?.id ?? props.id}
        name={field?.name ?? props.name}
        placeholder={field?.labeled ? undefined : props.placeholder}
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
                  : undefined)
        }
        aria-describedby={field?.describedBy ?? props["aria-describedby"]}
        aria-invalid={invalid || field?.invalid}
        data-invalid={invalid || field?.invalid || undefined}
        className={classNames?.root}
        style={styles?.root}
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
