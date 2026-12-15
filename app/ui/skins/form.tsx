import * as React from "react";
import {
  Form as FormHeadless,
  FormSubmit as FormSubmitHeadless,
  FormContext,
} from "../components/form";
export { FormField } from "../components/form";
export type { FieldState, FormFieldProps } from "../components/form";
import { cn } from "../utils/cn";
import { buttonVariants } from "./button";

type FormSubmitProps = React.ComponentProps<typeof FormSubmitHeadless>;

const formClasses = "w-full min-w-0 flex flex-col gap-4";

const formBodyClasses = "grid justify-center gap-4";

const formHeaderClasses = "flex justify-center text-center";

const formFooterClasses = "flex justify-center gap-2";

const formSubmitClassesByState = (disabled: boolean | undefined) =>
  disabled ? buttonVariants.disabled : buttonVariants.primary;

export function FormSubmit({ className, children, ...props }: FormSubmitProps) {
  const { isPending } = React.useContext(FormContext);
  const disabled = isPending || props.disabled;
  return (
    <FormSubmitHeadless
      {...props}
      className={
        /* @__PURE__ */ cn(
          formSubmitClassesByState(disabled),
          children === null || children === undefined ? "pure-icon" : undefined,
          className,
        )
      }
    >
      {children}
    </FormSubmitHeadless>
  );
}

export function Form({
  className,
  classNames,
  ...props
}: React.ComponentProps<typeof FormHeadless>) {
  return (
    <FormHeadless
      {...props}
      className={/* @__PURE__ */ cn(formClasses, className)}
      classNames={{
        header: /* @__PURE__ */ cn(formHeaderClasses, classNames?.header),
        body: /* @__PURE__ */ cn(formBodyClasses, classNames?.body),
        footer: /* @__PURE__ */ cn(formFooterClasses, classNames?.footer),
      }}
    />
  );
}
