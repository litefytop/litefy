// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { CheckboxGroup } from "../app/ui/components/checkbox";
import { Form, FormField, type FormRef, type FormValues } from "../app/ui/components/form";
import { Input } from "../app/ui/components/input";
import { RadioGroup } from "../app/ui/components/radio";

/* 表单命令式接口（setValues / reset / 提交取值）的行为守卫：容器不维护元素注册表，
   全靠 form.elements 按 name 找控件、靠原生事件把值送进 React，这里逐条钉住。 */
vi.hoisted(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  window.matchMedia ??= ((query: string) => ({
    matches: false,
    media: query,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    onchange: null,
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
});

function mount(node: React.ReactNode) {
  const container = document.createElement("div");
  document.body.append(container);
  act(() => {
    createRoot(container).render(node);
  });
  return container;
}

function harness(initial?: { onValues?: (values: FormValues) => void }) {
  const ref = React.createRef<FormRef>();
  const submit = vi.fn((_values: FormValues) => Promise.resolve(true));
  const element = (
    <Form
      ref={ref}
      onSubmit={(values) => {
        initial?.onValues?.(values);
        return submit(values);
      }}
    >
      <Input name="title" label="Title" />
      <RadioGroup
        name="plan"
        label="Plan"
        defaultValue="pro"
        options={[
          { label: "Free", value: "free" },
          { label: "Pro", value: "pro" },
          { label: "Team", value: "team" },
        ]}
      />
      <CheckboxGroup
        name="tags"
        label="Tags"
        options={[
          { label: "A", value: "a" },
          { label: "B", value: "b" },
          { label: "C", value: "c" },
        ]}
      />
    </Form>
  );
  return { ref, element, submit };
}

const textInput = (container: HTMLElement) =>
  container.querySelector<HTMLInputElement>('input[name="title"]')!;
const checkboxOf = (container: HTMLElement, value: string) =>
  container.querySelector<HTMLInputElement>(`input[name="tags"][value="${value}"]`)!;
const radioOf = (container: HTMLElement, value: string) =>
  container.querySelector<HTMLInputElement>(`input[name="plan"][value="${value}"]`)!;

describe("form", () => {
  it("submits native input, radio and checkbox values", async () => {
    const seen: FormValues[] = [];
    const { element, submit } = harness({ onValues: (values) => seen.push(values) });
    const container = mount(element);
    act(() => {
      textInput(container).value = "hello";
      textInput(container).dispatchEvent(new Event("input", { bubbles: true }));
    });
    act(() => {
      radioOf(container, "team").click();
    });
    act(() => {
      checkboxOf(container, "b").click();
      checkboxOf(container, "c").click();
    });
    act(() => {
      container.querySelector("form")!.requestSubmit();
    });
    await act(() => Promise.resolve());
    expect(submit).toHaveBeenCalledTimes(1);
    expect(seen.at(-1)).toMatchObject({ title: "hello", plan: "team", tags: ["b", "c"] });
  });

  it("setValues drives text, radio and every checkbox in one pass", () => {
    const { element, ref } = harness();
    const container = mount(element);
    act(() => {
      ref.current?.setValues({ title: "Jane Doe", plan: "free", tags: ["a", "c"] });
    });
    expect(textInput(container).value).toBe("Jane Doe");
    expect(radioOf(container, "free").checked).toBe(true);
    expect(checkboxOf(container, "a").checked).toBe(true);
    expect(checkboxOf(container, "b").checked).toBe(false);
    expect(checkboxOf(container, "c").checked).toBe(true);
  });

  it("reset restores native defaults and the uncontrolled groups' internal state", () => {
    const { element, ref } = harness();
    const container = mount(element);
    act(() => {
      ref.current?.setValues({ title: "Jane Doe", plan: "team", tags: ["b"] });
    });
    act(() => {
      ref.current?.reset();
    });
    expect(textInput(container).value).toBe("");
    expect(radioOf(container, "pro").checked).toBe(true);
    expect(radioOf(container, "team").checked).toBe(false);
    for (const value of ["a", "b", "c"]) {
      expect(checkboxOf(container, value).checked).toBe(false);
    }
  });

  it("FormField hands the control plain invalid / error props", async () => {
    const container = mount(
      <Form onSubmit={() => Promise.resolve(false)}>
        <FormField name="title" validate={(value) => (value ? true : "Title is required")}>
          {(field) => <Input name="title" label="Title" {...field} />}
        </FormField>
      </Form>,
    );
    act(() => {
      container.querySelector("form")!.requestSubmit();
    });
    await act(() => Promise.resolve());
    const input = textInput(container);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")).toBeTruthy();
    expect(container.textContent).toContain("Title is required");
  });
});