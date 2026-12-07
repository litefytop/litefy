import * as React from "react";
import { Form as FormHeadless, FormSubmit as FormSubmitHeadless, FormContext } from "../components/form";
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
  return <FormSubmitHeadless {...props} className={/* @__PURE__ */ cn(formSubmitClassesByState(disabled), children === null || children === undefined ? "pure-icon" : undefined, className)}>{children}</FormSubmitHeadless>;
}

export function Form({ className, classNames, ...props }: React.ComponentProps<typeof FormHeadless>) {
  return <FormHeadless {...props} className={/* @__PURE__ */ cn(formClasses, className)} classNames={{ header: /* @__PURE__ */ cn(formHeaderClasses, classNames?.header), body: /* @__PURE__ */ cn(formBodyClasses, classNames?.body), footer: /* @__PURE__ */ cn(formFooterClasses, classNames?.footer) }} />;
}

export const fieldFloatingLabelClasses =
  "absolute start-3 top-1 z-10 origin-left text-sm leading-5 " +
  "translate-y-2 transition-[translate,scale] duration-sm ease-frame " +
  "[&:has(~_input:focus)]:translate-y-0 [&:has(~_input:focus)]:scale-75 " +
  "[&:has(~_input:not(:placeholder-shown))]:translate-y-0 [&:has(~_input:not(:placeholder-shown))]:scale-75 " +
  "[&:has(~_textarea:focus)]:translate-y-0 [&:has(~_textarea:focus)]:scale-75 " +
  "[&:has(~_textarea:not(:placeholder-shown))]:translate-y-0 [&:has(~_textarea:not(:placeholder-shown))]:scale-75";

export const fieldChromeClasses = {
  root:
    "w-full min-w-0 max-w-[20rem] [&>*+*]:mt-1 data-[label-layout=horizontal]:flex data-[label-layout=horizontal]:items-start " +
    "data-[label-layout=horizontal]:gap-x-3 data-[label-layout=horizontal]:[&>*+*]:mt-0",
  control: "min-w-0 flex-1 [&>*+*]:mt-1",
  label:
    "block ps-2 select-none text-sm control-label " +
    "data-[label-layout=horizontal]:flex data-[label-layout=horizontal]:min-h-control data-[label-layout=horizontal]:items-center",
  required: "text-destructive-independent",
  description: "block h-5 ps-2 text-sm leading-body font-field text-foreground",
  error:
    "pointer-events-none absolute inset-0 z-10 flex items-center overflow-hidden px-control-x rounded-md border-frame border-destructive-independent " +
    "bg-background text-sm leading-5 font-field text-destructive-independent truncate transition-opacity duration-sm opacity-0 data-[error=true]:opacity-100",
};
