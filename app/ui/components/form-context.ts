"use client";
import * as React from "react";

/* 表单上下文（Form 与字段控件共享的最小面）：只放类型与 Context 本体，
   不放任何组件——控件（checkbox / radio）只要注册通道时引这里，
   不会把整个 form.tsx（Form / FormSubmit / 校验门禁）拖进自己的闭包。 */
export type FormElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
export type FormValue = string | number | string[] | number[] | null;
export type Setter = (value: FormValue) => void;
export type Entry = {
  elements: FormElement[];
  setter?: Setter;
};
export type FieldApi = {
  validate: (value: string) => Promise<{ ok: boolean; message: string; markInvalid: boolean }>;
  setError: (error: { text: string; markInvalid: boolean } | null) => void;
};
export type FormContextType = {
  isPending: boolean;
  register: (name: string, element: FormElement | null, setter?: Setter) => void;
  unregister: (name: string) => void;
  registerField: (name: string, api: FieldApi) => void;
  unregisterField: (name: string) => void;
  formValues: Record<string, FormValue>;
  setFormValues: React.Dispatch<React.SetStateAction<Record<string, FormValue>>>;
};
export const FormContext = /* @__PURE__ */ React.createContext<FormContextType>({
  isPending: false,
  register: () => {},
  unregister: () => {},
  registerField: () => {},
  unregisterField: () => {},
  formValues: {},
  setFormValues: () => {},
});
