"use client";
import * as React from "react";
import { Button } from "./button";
import { Loader2 } from "./icons";
import { useSpin } from "../utils/use-spin";
type FormElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
type FormValue = string | number | string[] | number[] | null;
type Setter = (value: FormValue) => void;
type Entry = {
    elements: FormElement[];
    setter?: Setter;
};
export type FieldApi = {
    validate: (value: string) => Promise<{ ok: boolean; message: string; markInvalid: boolean }>;
    setError: (error: { text: string; markInvalid: boolean } | null) => void;
};
type FormContextType = {
    isPending: boolean;
    register: (name: string, element: FormElement | null, setter?: Setter) => void;
    unregister: (name: string) => void;
    registerField: (name: string, api: FieldApi) => void;
    unregisterField: (name: string) => void;
    formValues: Record<string, FormValue>;
    setFormValues: React.Dispatch<React.SetStateAction<Record<string, FormValue>>>;
    labelLayout?: "vertical" | "horizontal";
};
const FormContext = /* @__PURE__ */ React.createContext<FormContextType>({
    isPending: false,
    register: () => { },
    unregister: () => { },
    registerField: () => { },
    unregisterField: () => { },
    formValues: {},
    setFormValues: () => { },
    labelLayout: undefined,
});
export type FieldValidateResult = string | { message: string; invalid?: boolean } | boolean | null | undefined;
export type FieldLabelLayout = "cell" | "vertical" | "horizontal";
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
export type FieldRenderInfo = {
    id: string;
    labelId: string;
    label: React.ReactNode;
    name: string;
    hintId: string;
    alertId: string;
    invalid: boolean;
    describedBy: string | undefined;
};
export interface FieldProps {
    name: string;
    label?: React.ReactNode;
    labelLayout?: FieldLabelLayout;
    description?: React.ReactNode;
    required?: boolean;
    validate?: (value: string) => FieldValidateResult | Promise<FieldValidateResult>;
    validateTrigger?: "submit" | "change" | "blur";
    id?: string;
    fieldClassNames?: FieldClassNames;
    fieldStyles?: FieldStyles;
    className?: string;
    children: (field: FieldRenderInfo) => React.ReactNode;
}
type FieldError = { text: string; markInvalid: boolean } | null;
export function useFieldLabelLayout(layout?: FieldLabelLayout, fallback: FieldLabelLayout = "vertical"): FieldLabelLayout {
    const { labelLayout } = React.useContext(FormContext);
    return layout ?? labelLayout ?? fallback;
}
const normalize = (result: FieldValidateResult): { ok: boolean; message: string; markInvalid: boolean } => {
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
export function Field({ name, label, labelLayout, description, required, validate, validateTrigger = "submit", id: idProp, fieldClassNames, fieldStyles, children }: FieldProps) {
    const { register, registerField, unregisterField } = React.useContext(FormContext);
    const resolvedLayout = useFieldLabelLayout(labelLayout);
    const autoId = React.useId();
    const id = idProp ?? autoId;
    const hintId = `${id}-hint`;
    const alertId = `${id}-alert`;
    const labelId = `${id}-label`;
    const shellRef = React.useRef<HTMLDivElement | null>(null);
    const valueRef = React.useRef<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>(null);
    const [error, setError] = React.useState<FieldError>(null);
    const errorRef = React.useRef<FieldError>(null);
    const [focused, setFocused] = React.useState(false);
    const validateRef = React.useRef(validate);
    React.useEffect(() => {
        validateRef.current = validate;
        errorRef.current = error;
    });
    const isInvalid = error?.markInvalid === true;
    const showError = isInvalid && !!error?.text && !focused;
    const applyResult = (result: FieldValidateResult) => {
        const outcome = normalize(result);
        setError(outcome.ok ? null : { text: outcome.message, markInvalid: outcome.markInvalid });
    };
    const runValidate = (value: string) => {
        const current = validateRef.current;
        if (!current)
            return;
        const result = current(value);
        if (result instanceof Promise) {
            result.then(applyResult);
        }
        else {
            applyResult(result);
        }
    };
    const readValue = () => valueRef.current?.value ?? "";
    const setShellRef = (node: HTMLDivElement | null) => {
        shellRef.current = node;
        const target = node?.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea") ?? null;
        valueRef.current = target;
        register(name, target);
    };
    React.useEffect(() => {
        const current = validateRef.current;
        if (!current)
            return;
        const api = {
            validate: async (value: string) => normalize(await current(value)),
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
        if (!shell)
            return;
        const onEvent = () => handleValueEventRef.current();
        shell.addEventListener("input", onEvent);
        shell.addEventListener("change", onEvent);
        return () => {
            shell.removeEventListener("input", onEvent);
            shell.removeEventListener("change", onEvent);
        };
    }, []);
    const handleBlurCapture = () => {
        setFocused(false);
        if (validateTrigger === "blur") {
            runValidate(readValue());
        }
    };
    const describedBy = error ? alertId : description ? hintId : undefined;
    const labelNode = label ? (<label id={labelId} htmlFor={id} data-label-layout={resolvedLayout} className={fieldClassNames?.label} style={fieldStyles?.label}>
        {label}
        {required && <span className={fieldClassNames?.required} aria-hidden> *</span>}
      </label>) : null;
    const info: FieldRenderInfo = { id, labelId, label: labelNode, name, hintId, alertId, invalid: isInvalid, describedBy };
    return (<div data-invalid={isInvalid || undefined} data-label-layout={resolvedLayout} className={fieldClassNames?.root}>
      {resolvedLayout !== "cell" && labelNode}
      <div data-field-control className={fieldClassNames?.control}>
        <div ref={setShellRef} className="relative" onFocusCapture={() => setFocused(true)} onBlurCapture={handleBlurCapture}>
          {children(info)}
          {error && error.text && (<div role="alert" id={alertId} aria-hidden={!showError || undefined} data-error={showError || undefined} className={fieldClassNames?.error} style={fieldStyles?.error}>
            <span data-error={showError || undefined} className="inline-block transition-transform duration-sm ease-frame -translate-y-full data-[error=true]:translate-y-0">{error.text}</span>
          </div>)}
        </div>
        {description && (<small id={hintId} className={fieldClassNames?.description} style={fieldStyles?.description} aria-live="polite">
          {description}
        </small>)}
      </div>
    </div>);
}
export type FormValues = Record<string, string | string[]>;
function writeNativeValue(el: FormElement, value: string) {
    const proto = el instanceof HTMLTextAreaElement
        ? HTMLTextAreaElement.prototype
        : el instanceof HTMLSelectElement
            ? HTMLSelectElement.prototype
            : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
    if (setter)
        setter.call(el, value);
    else
        el.value = value;
}
const processFormData = (formData: FormData): FormValues => {
    const result: FormValues = {};
    for (const [key, value] of formData.entries()) {
        if (typeof value !== "string")
            continue;
        if (key in result) {
            const prev = result[key];
            result[key] = Array.isArray(prev) ? [...prev, value] : [prev, value];
        }
        else {
            result[key] = value;
        }
    }
    return result;
};
export type FormRef = {
    setValues: (values: Record<string, FormValue>) => void;
    reset: () => void;
    submit: () => void;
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
    labelLayout?: "vertical" | "horizontal";
    onSubmit: (values: FormValues) => Promise<boolean>;
    autoReset?: boolean;
    onReset?: () => void;
    ref?: React.Ref<FormRef>;
};
export function Form({ children, onSubmit, header, footer, columns = 1, classNames, labelLayout, className, ref: externalRef, autoReset = true, onReset, ...props }: FormProps) {
    const internalRef = React.useRef<HTMLFormElement>(null);
    const elementsRef = React.useRef<Map<string, Entry>>(new Map());
    const fieldsRef = React.useRef<Map<string, FieldApi>>(new Map());
    const [formValues, setFormValues] = React.useState<Record<string, FormValue>>({});
    const registerField = React.useCallback((name: string, api: FieldApi) => {
        fieldsRef.current.set(name, api);
    }, []);
    const unregisterField = React.useCallback((name: string) => {
        fieldsRef.current.delete(name);
    }, []);
    const registerElement = React.useCallback((name: string, element: FormElement) => {
        const existing = elementsRef.current.get(name);
        if (!existing) {
            elementsRef.current.set(name, { elements: [element] });
        }
        else if (!existing.elements.includes(element)) {
            existing.elements.push(element);
        }
    }, []);
    const registerSetter = React.useCallback((name: string, setter: Setter) => {
        const existing = elementsRef.current.get(name);
        if (!existing) {
            elementsRef.current.set(name, { elements: [], setter });
        }
        else {
            existing.setter = setter;
        }
    }, []);
    const register = React.useCallback((name: string, element: FormElement | null, setter?: Setter) => {
        if (setter) {
            registerSetter(name, setter);
        }
        else if (element) {
            registerElement(name, element);
        }
    }, [registerElement, registerSetter]);
    const unregister = React.useCallback((name: string) => {
        elementsRef.current.delete(name);
    }, []);
    const setValues = React.useCallback((values: Record<string, FormValue>) => {
        const newState: Record<string, FormValue> = {};
        const entries = Object.entries(values);
        for (const [name, value] of entries) {
            if (Array.isArray(value)) {
                newState[name] = value.map((v) => (typeof v === "string" ? v : String(v)));
            }
            else {
                newState[name] = value;
            }
        }
        setFormValues((prev) => ({ ...prev, ...newState }));
        for (const [name, value] of entries) {
            const entry = elementsRef.current.get(name);
            if (!entry)
                continue;
            if (entry.setter) {
                entry.setter(Array.isArray(value) ? value.map(String) : value);
                continue;
            }
            const els = entry.elements;
            if (Array.isArray(value)) {
                const valSet = new Set(value.map(String));
                els.forEach((el) => {
                    if (el instanceof HTMLInputElement && el.type === "checkbox" && el.checked !== valSet.has(el.value))
                        el.click();
                });
            }
            else {
                const strVal = String(value);
                els.forEach((el) => {
                    if (el instanceof HTMLInputElement && el.type === "radio") {
                        if (el.value === strVal && !el.checked)
                            el.click();
                    }
                    else {
                        const oldValue = el.value;
                        if (oldValue !== strVal) {
                            writeNativeValue(el, strVal);
                            el.dispatchEvent(new Event("input", { bubbles: true }));
                            el.dispatchEvent(new Event("change", { bubbles: true }));
                        }
                    }
                });
            }
        }
    }, []);
    const reset = React.useCallback(() => {
        internalRef.current?.reset();
        elementsRef.current.forEach((entry) => {
            if (entry.setter) {
                entry.setter(null);
            }
        });
        setFormValues({});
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
    const formValuesRef = React.useRef(formValues);
    React.useEffect(() => {
        formValuesRef.current = formValues;
    }, [formValues]);
    const [isPending, startTransition] = React.useTransition();
    const runAction = React.useCallback(async (formData: FormData) => {
        const currentFormValues = formValuesRef.current;
        elementsRef.current.forEach((entry, name) => {
            if (entry.setter && currentFormValues[name] !== undefined) {
                formData.delete(name);
                const val = currentFormValues[name];
                if (Array.isArray(val)) {
                    val.forEach((v) => {
                        formData.append(name, String(v));
                    });
                }
                else {
                    formData.set(name, String(val));
                }
            }
        });
        const values = processFormData(formData);
        let valid = true;
        for (const [fieldName, api] of fieldsRef.current) {
            const raw = values[fieldName];
            const outcome = await api.validate(Array.isArray(raw) ? raw.join(",") : (raw ?? ""));
            api.setError(outcome.ok ? null : { text: outcome.message, markInvalid: outcome.markInvalid });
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
        }
        catch (error) {
            console.error("Form submission error:", error);
        }
    }, [onSubmit, autoReset, reset]);
    const handleSubmit = React.useCallback((event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(async () => {
            await runAction(formData);
        });
    }, [runAction]);
    const resolvedLabelLayout = labelLayout ?? "vertical";
    const contextValue = React.useMemo(() => ({ isPending, register, unregister, registerField, unregisterField, formValues, setFormValues, labelLayout: resolvedLabelLayout }), [isPending, register, unregister, registerField, unregisterField, formValues, resolvedLabelLayout]);
    return (<FormContext.Provider value={contextValue}>
      <form ref={internalRef} onSubmit={handleSubmit} noValidate className={className} {...props}>
        {header && <div data-form-header className={classNames?.header}>{header}</div>}
        <div data-form-body data-form-columns={columns} className={classNames?.body} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 20rem))` }}>
          {children}
        </div>
        {footer && <div data-form-footer className={classNames?.footer}>{footer}</div>}
      </form>
    </FormContext.Provider>);
}
type FormSubmitProps = React.ComponentProps<"button"> & {
    loadingIcon?: React.ReactNode;
};
export function FormSubmit({ children, className, loadingIcon, ...props }: FormSubmitProps) {
    const { isPending } = React.useContext(FormContext);
    const spinRef = useSpin<SVGSVGElement>(isPending);
    return (<Button type="submit" disabled={isPending} aria-busy={isPending || undefined} status={{ icon: loadingIcon ?? <Loader2 ref={spinRef} />, active: isPending }} className={className} {...props}>
      {children}
    </Button>);
}
export { FormContext };
