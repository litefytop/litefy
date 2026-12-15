"use client";
import * as React from "react";
import { Button } from "./button";
import { Loader2Icon } from "../icons/icon-loader2";
import { useSpin } from "../utils/use-spin";

/* 表单：容器（提交编排、取值、重置）与字段行为（FormField 校验状态机）同住一个模块。
   字段的排版（label / 描述 / 错误行）住在 ./field 的 FieldShell 里，控件自己做；
   FormField 只负责登记、监听与产出 { invalid, error } 两个普通 props，控件不认识它。 */

/** 表单控件里能被 Form 取值 / 写值的元素。 */
export type FormElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
/** 单个字段的值；多值字段（勾选组）是数组。 */
export type FormValue = string | number | string[] | number[] | null;

export type FieldValidateResult =
  | string
  | { message: string; invalid?: boolean }
  | boolean
  | null
  | undefined;
/** FormField 交给控件的两个普通 props：一个标记破坏态，一个给错误文案。 */
export type FieldState = {
  invalid: boolean;
  error: React.ReactNode;
};
export interface FormFieldProps {
  /** 登记名，与控件的 name 一致；Form 取值与 setValues 都按它找控件。 */
  name: string;
  validate?: (value: string) => FieldValidateResult | Promise<FieldValidateResult>;
  validateTrigger?: "submit" | "change" | "blur";
  children: (field: FieldState) => React.ReactNode;
}
type FieldError = { text: string; markInvalid: boolean } | null;
/** 容器持有的一份字段校验句柄：提交时逐个跑，结果落到该字段自己的错误态。 */
export type FieldApi = {
  validate: (value: string) => Promise<{ ok: boolean; message: string; markInvalid: boolean }>;
  setError: (error: FieldError) => void;
};
type FormContextType = {
  isPending: boolean;
  registerField: (name: string, api: FieldApi) => void;
  unregisterField: (name: string) => void;
};
export const FormContext = /* @__PURE__ */ React.createContext<FormContextType>({
  isPending: false,
  registerField: () => {},
  unregisterField: () => {},
});

export type FormValues = Record<string, string | string[]>;
export type FormRef = {
  setValues: (values: Record<string, FormValue>) => void;
  reset: () => void;
  submit: () => void;
};

const nativeValueSetter = (el: FormElement) => {
  const proto =
    el instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype
      : el instanceof HTMLSelectElement
        ? HTMLSelectElement.prototype
        : HTMLInputElement.prototype;
  return Object.getOwnPropertyDescriptor(proto, "value")?.set;
};

const writeNativeValue = (el: FormElement, value: string) => {
  const setter = nativeValueSetter(el);
  if (setter) setter.call(el, value);
  else el.value = value;
};

/* 按名字取控件：表单自己的 elements 就是那张表，不必再维护一份注册表。
   一个名字可以对应多个控件（勾选组、单选组）。 */
const controlsNamed = (form: HTMLFormElement | null, name: string): FormElement[] => {
  if (!form) return [];
  const found: FormElement[] = [];
  for (const el of Array.from(form.elements)) {
    if (
      (el instanceof HTMLInputElement ||
        el instanceof HTMLSelectElement ||
        el instanceof HTMLTextAreaElement) &&
      el.name === name
    ) {
      found.push(el);
    }
  }
  return found;
};

const processFormData = (formData: FormData): FormValues => {
  const result: FormValues = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value !== "string") continue;
    if (key in result) {
      const prev = result[key];
      result[key] = Array.isArray(prev) ? [...prev, value] : [prev, value];
    } else {
      result[key] = value;
    }
  }
  return result;
};

type FormProps = Omit<React.ComponentProps<"form">, "action" | "onSubmit" | "ref"> & {
  header?: React.ReactNode;
  footer?: React.ReactNode;
  columns?: number;
  classNames?: {
    header?: string;
    body?: string;
    footer?: string;
  };
  onSubmit: (values: FormValues) => Promise<boolean>;
  autoReset?: boolean;
  onReset?: () => void;
  ref?: React.Ref<FormRef>;
};

export function Form({
  children,
  onSubmit,
  header,
  footer,
  columns = 1,
  classNames,
  className,
  ref: externalRef,
  autoReset = true,
  onReset,
  ...props
}: FormProps) {
  const internalRef = React.useRef<HTMLFormElement>(null);
  const fieldsRef = React.useRef<Map<string, FieldApi>>(new Map());
  const registerField = React.useCallback((name: string, api: FieldApi) => {
    fieldsRef.current.set(name, api);
  }, []);
  const unregisterField = React.useCallback((name: string) => {
    fieldsRef.current.delete(name);
  }, []);
  const setValues = React.useCallback((values: Record<string, FormValue>) => {
    const form = internalRef.current;
    for (const [name, value] of Object.entries(values)) {
      const controls = controlsNamed(form, name);
      if (controls.length === 0) continue;
      if (Array.isArray(value)) {
        const wanted = new Set(value.map(String));
        for (const el of controls) {
          if (el.disabled) continue;
          if (el instanceof HTMLInputElement && el.type === "checkbox" && el.checked !== wanted.has(el.value)) {
            el.click();
          }
        }
        continue;
      }
      const next = value === null ? "" : String(value);
      for (const el of controls) {
        if (el.disabled) continue;
        if (el instanceof HTMLInputElement && el.type === "radio") {
          if (el.value === next && !el.checked) el.click();
          continue;
        }
        if (el.value === next) continue;
        writeNativeValue(el, next);
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
  }, []);
  const reset = React.useCallback(() => {
    internalRef.current?.reset();
    onReset?.();
  }, [onReset]);
  const submit = React.useCallback(() => {
    internalRef.current?.requestSubmit();
  }, []);
  React.useImperativeHandle(externalRef, () => ({ setValues, reset, submit }), [
    setValues,
    reset,
    submit,
  ]);
  const [isPending, startTransition] = React.useTransition();
  const runAction = React.useCallback(
    async (formData: FormData) => {
      const values = processFormData(formData);
      let valid = true;
      for (const [fieldName, api] of fieldsRef.current) {
        const raw = values[fieldName];
        const outcome = await api.validate(Array.isArray(raw) ? raw.join(",") : (raw ?? ""));
        api.setError(
          outcome.ok ? null : { text: outcome.message, markInvalid: outcome.markInvalid },
        );
        if (!outcome.ok) {
          valid = false;
        }
      }
      if (!valid) {
        return;
      }
      try {
        const success = await onSubmit(values);
        if (success && autoReset) {
          reset();
        }
      } catch (error) {
        console.error("Form submission error:", error);
      }
    },
    [onSubmit, autoReset, reset],
  );
  const handleSubmit = React.useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      startTransition(async () => {
        await runAction(formData);
      });
    },
    [runAction],
  );
  const contextValue = React.useMemo(
    () => ({ isPending, registerField, unregisterField }),
    [isPending, registerField, unregisterField],
  );
  return (
    <FormContext.Provider value={contextValue}>
      <form ref={internalRef} onSubmit={handleSubmit} noValidate className={className} {...props}>
        {header && (
          <div data-form-header className={classNames?.header}>
            {header}
          </div>
        )}
        <div
          data-form-body
          data-form-columns={columns}
          className={classNames?.body}
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 20rem))` }}
        >
          {children}
        </div>
        {footer && (
          <div data-form-footer className={classNames?.footer}>
            {footer}
          </div>
        )}
      </form>
    </FormContext.Provider>
  );
}

type FormSubmitProps = React.ComponentProps<"button"> & {
  loadingIcon?: React.ReactNode;
};

export function FormSubmit({ children, className, loadingIcon, ...props }: FormSubmitProps) {
  const { isPending } = React.useContext(FormContext);
  const spinRef = useSpin<SVGSVGElement>(isPending);
  return (
    <Button
      type="submit"
      disabled={isPending}
      aria-busy={isPending || undefined}
      status={{ icon: loadingIcon ?? <Loader2Icon ref={spinRef} />, active: isPending }}
      className={className}
      {...props}
    >
      {children}
    </Button>
  );
}

/* 字段机制：label / description / 校验状态机 / id 与无障碍 id 生成，渲染权交给调用方的
   render-prop（控件据此拼自己的外壳）。不读表单数据，只向容器登记一份校验句柄。 */

const normalize = (
  result: FieldValidateResult,
): { ok: boolean; message: string; markInvalid: boolean } => {
  if (result === true || result === null || result === undefined) {
    return { ok: true, message: "", markInvalid: false };
  }
  if (typeof result === "string") {
    return { ok: false, message: result, markInvalid: true };
  }
  if (typeof result === "boolean") {
    return { ok: false, message: "", markInvalid: true };
  }
  return { ok: false, message: result.message, markInvalid: result.invalid !== false };
};

export function FormField({ name, validate, validateTrigger = "submit", children }: FormFieldProps) {
  const { registerField, unregisterField } = React.useContext(FormContext);
  const shellRef = React.useRef<HTMLDivElement | null>(null);
  const valueRef = React.useRef<FormElement | null>(null);
  const [error, setError] = React.useState<FieldError>(null);
  const errorRef = React.useRef<FieldError>(null);
  const validateRef = React.useRef(validate);
  React.useEffect(() => {
    validateRef.current = validate;
    errorRef.current = error;
  });
  const isInvalid = error?.markInvalid === true;
  const applyResult = (result: FieldValidateResult) => {
    const outcome = normalize(result);
    setError(outcome.ok ? null : { text: outcome.message, markInvalid: outcome.markInvalid });
  };
  const runValidate = (value: string) => {
    const current = validateRef.current;
    if (!current) return;
    const result = current(value);
    if (result instanceof Promise) {
      result.then(applyResult);
    } else {
      applyResult(result);
    }
  };
  const readValue = () => valueRef.current?.value ?? "";
  const setShellRef = (node: HTMLDivElement | null) => {
    shellRef.current = node;
    valueRef.current = node?.querySelector<FormElement>("input, select, textarea") ?? null;
  };
  React.useEffect(() => {
    if (!validateRef.current) return;
    const api: FieldApi = {
      validate: async (value: string) => normalize(await validateRef.current?.(value)),
      setError: (next: FieldError) => setError(next),
    };
    registerField(name, api);
    return () => unregisterField(name);
  }, [name, registerField, unregisterField]);
  const handleValueEvent = () => {
    if (validateTrigger === "change" || errorRef.current !== null) {
      runValidate(readValue());
    }
  };
  const handleValueEventRef = React.useRef(handleValueEvent);
  React.useEffect(() => {
    handleValueEventRef.current = handleValueEvent;
  });
  React.useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    const onEvent = () => handleValueEventRef.current();
    shell.addEventListener("input", onEvent);
    shell.addEventListener("change", onEvent);
    return () => {
      shell.removeEventListener("input", onEvent);
      shell.removeEventListener("change", onEvent);
    };
  }, []);
  const handleBlurCapture = () => {
    if (validateTrigger === "blur") {
      runValidate(readValue());
    }
  };
  return (
    <div ref={setShellRef} onBlurCapture={handleBlurCapture}>
      {children({ invalid: isInvalid, error: isInvalid && error?.text ? error.text : undefined })}
    </div>
  );
}