// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { PromptBar } from "../app/ui/skins/promptbar";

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
    HTMLElement.prototype.showPopover ??= () => undefined;
    HTMLElement.prototype.hidePopover ??= () => undefined;
});

function mount(node: React.ReactNode): { container: HTMLElement; unmount: () => void } {
    const container = document.createElement("div");
    document.body.append(container);
    const root = createRoot(container);
    act(() => {
        root.render(node);
    });
    return { container, unmount: () => act(() => root.unmount()) };
}

function textareaOf(container: HTMLElement): HTMLTextAreaElement {
    return container.querySelector("textarea")!;
}

function typeText(textarea: HTMLTextAreaElement, text: string): void {
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!;
    setter.call(textarea, text);
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
}

describe("PromptBar 输入与提交", () => {
    it("非受控输入更新文本域与 data-empty，提交后清空", () => {
        const onSubmit = vi.fn();
        const { container, unmount } = mount(<PromptBar onSubmit={onSubmit} />);
        const textarea = textareaOf(container);
        expect(container.querySelector<HTMLElement>("[data-empty]")!.dataset.empty).toBe("true");
        act(() => {
            typeText(textarea, "hello");
        });
        expect(textarea.value).toBe("hello");
        expect(textarea.dataset.empty).toBe("false");
        act(() => {
            textarea.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        });
        expect(onSubmit).toHaveBeenCalledWith("hello");
        expect(textarea.value).toBe("");
        unmount();
    });

    it("受控值不自行清空，提交交消费方处理", () => {
        const onSubmit = vi.fn();
        const onValueChange = vi.fn();
        const { container, unmount } = mount(
            <PromptBar value="fixed" onValueChange={onValueChange} onSubmit={onSubmit} />,
        );
        const textarea = textareaOf(container);
        act(() => {
            typeText(textarea, "next");
        });
        expect(onValueChange).toHaveBeenCalledWith("next");
        act(() => {
            textarea.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        });
        expect(onSubmit).toHaveBeenCalledWith("fixed");
        expect(textarea.value).toBe("fixed");
        unmount();
    });

    it("Shift+Enter 不提交，组合输入期间不提交", () => {
        const onSubmit = vi.fn();
        const { container, unmount } = mount(<PromptBar defaultValue="draft" onSubmit={onSubmit} />);
        const textarea = textareaOf(container);
        act(() => {
            textarea.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", shiftKey: true, bubbles: true }));
        });
        expect(onSubmit).not.toHaveBeenCalled();
        act(() => {
            textarea.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true }));
            textarea.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        });
        expect(onSubmit).not.toHaveBeenCalled();
        act(() => {
            textarea.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true }));
            textarea.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        });
        expect(onSubmit).toHaveBeenCalledTimes(1);
        unmount();
    });

    it("纯空白视为空，发送按钮禁用", () => {
        const { container, unmount } = mount(<PromptBar defaultValue="   " onSubmit={vi.fn()} />);
        const send = container.querySelector<HTMLButtonElement>('[aria-label="Send message"]')!;
        expect(send.disabled).toBe(true);
        expect(container.querySelector<HTMLElement>("[data-empty]")!.dataset.empty).toBe("true");
        unmount();
    });

    it("loading 时渲染停止按钮并隐藏发送按钮", () => {
        const onStop = vi.fn();
        const { container, unmount } = mount(<PromptBar loading onStop={onStop} />);
        expect(container.querySelector('[aria-label="Send message"]')).toBeNull();
        const stop = container.querySelector<HTMLButtonElement>('[aria-label="Stop generating"]')!;
        expect(stop.getAttribute("aria-busy")).toBe("true");
        act(() => {
            stop.click();
        });
        expect(onStop).toHaveBeenCalledTimes(1);
        unmount();
    });

    it("只在传入回调时渲染附件与语音按钮，图标覆盖通道生效", () => {
        const { container, unmount } = mount(
            <PromptBar attachNode={<span data-testid="custom-attach" />} onAttach={vi.fn()} />,
        );
        expect(container.querySelector('[aria-label="Voice input"]')).toBeNull();
        expect(container.querySelector('[aria-label="Add attachment"]')).not.toBeNull();
        expect(container.querySelector('[data-testid="custom-attach"]')).not.toBeNull();
        unmount();
    });

    it("工具行顺序照 ReactBits：左槽附件在模型前，右槽语音在发送前", () => {
        const { container, unmount } = mount(
            <PromptBar modelLabel="Nova 3" onAttach={vi.fn()} onVoice={vi.fn()} />,
        );
        const leading = container.querySelector('[data-slot="leading"]')!;
        const trailing = container.querySelector('[data-slot="trailing"]')!;
        const leadingLabels = Array.from(leading.querySelectorAll("button")).map((button) =>
            button.getAttribute("aria-label"),
        );
        expect(leadingLabels).toEqual(["Add attachment", "Select model"]);
        const trailingLabels = Array.from(trailing.querySelectorAll("button")).map((button) =>
            button.getAttribute("aria-label"),
        );
        expect(trailingLabels).toEqual(["Voice input", "Send message"]);
        unmount();
    });

    it("attachItems 渲染加号菜单触发器，优先于 onAttach 按钮通道", () => {
        const onAttach = vi.fn();
        const { container, unmount } = mount(
            <PromptBar attachItems={[{ label: "Photos & files" }]} onAttach={onAttach} />,
        );
        const trigger = container.querySelector('[aria-label="Add attachment"]')!;
        expect(trigger).not.toBeNull();
        expect(trigger.getAttribute("aria-haspopup")).toBe("menu");
        expect(container.querySelector('[data-float-side="top"]')).not.toBeNull();
        unmount();
    });

    it("按住 Alt 触发 onVoice，松开触发 onVoiceEnd，业务侧结束录音", () => {
        const onVoice = vi.fn();
        const onVoiceEnd = vi.fn();
        const { container, unmount } = mount(<PromptBar onVoice={onVoice} onVoiceEnd={onVoiceEnd} />);
        const textarea = textareaOf(container);
        act(() => {
            textarea.dispatchEvent(new KeyboardEvent("keydown", { key: "Alt", bubbles: true }));
        });
        expect(onVoice).toHaveBeenCalledTimes(1);
        act(() => {
            textarea.dispatchEvent(new KeyboardEvent("keydown", { key: "Alt", repeat: true, bubbles: true }));
        });
        expect(onVoice).toHaveBeenCalledTimes(1);
        act(() => {
            textarea.dispatchEvent(new KeyboardEvent("keyup", { key: "Alt", bubbles: true }));
        });
        expect(onVoiceEnd).toHaveBeenCalledTimes(1);
        unmount();
    });

    it("有 modelLabel 时渲染模型触发器，无则不渲染", () => {
        const withModel = mount(<PromptBar modelLabel="Claude Sonnet 4" />);
        expect(withModel.container.querySelector('[aria-label="Select model"]')).not.toBeNull();
        expect(withModel.container.textContent).toContain("Claude Sonnet 4");
        withModel.unmount();
        const without = mount(<PromptBar />);
        expect(without.container.querySelector('[aria-label="Select model"]')).toBeNull();
        without.unmount();
    });

    it("模型选择回调透传，modelNode 覆盖缺省触发器内容", () => {
        const onModelSelect = vi.fn();
        const { container, unmount } = mount(
            <PromptBar
                modelLabel="Model"
                modelItems={[{ label: "GPT", onClick: undefined }]}
                onModelSelect={onModelSelect}
                modelNode={<span data-testid="custom-model">Custom</span>}
            />,
        );
        expect(container.querySelector('[data-testid="custom-model"]')).not.toBeNull();
        expect(onModelSelect).not.toHaveBeenCalled();
        unmount();
    });

    it("recording 时麦克风图标切换为波形，voiceNode 覆盖通道仍生效", () => {
        const { container, unmount } = mount(<PromptBar onVoice={vi.fn()} onVoiceEnd={vi.fn()} recording />);
        const voice = container.querySelector<HTMLButtonElement>('[aria-label="Voice input"]')!;
        expect(voice.querySelector('[role="img"]')).not.toBeNull();
        expect(voice.querySelector("svg")).toBeNull();
        unmount();
        const custom = mount(
            <PromptBar onVoice={vi.fn()} recording voiceNode={<span data-testid="custom-voice" />} />,
        );
        expect(custom.container.querySelector('[data-testid="custom-voice"]')).not.toBeNull();
        expect(custom.container.querySelector('[role="img"]')).toBeNull();
        custom.unmount();
    });

    it("recording 时文本域保持可输入（无 inert、无覆盖层），根发 data-recording", () => {
        const { container, unmount } = mount(<PromptBar onVoice={vi.fn()} onVoiceEnd={vi.fn()} recording />);
        const textarea = container.querySelector("textarea")!;
        expect(textarea.hasAttribute("inert")).toBe(false);
        expect(textarea.getAttribute("aria-hidden")).toBeNull();
        expect(container.querySelector('[data-slot="recording"]')).toBeNull();
        expect(container.querySelector<HTMLElement>("[data-recording]")!.dataset.recording).toBe("true");
        unmount();
    });

    it("麦克风点击为开关：未录音触发 onVoice，录音中触发 onVoiceEnd", () => {
        const onVoice = vi.fn();
        const onVoiceEnd = vi.fn();
        const idle = mount(<PromptBar onVoice={onVoice} onVoiceEnd={onVoiceEnd} />);
        act(() => {
            idle.container.querySelector<HTMLButtonElement>('[aria-label="Voice input"]')!.click();
        });
        expect(onVoice).toHaveBeenCalledTimes(1);
        expect(onVoiceEnd).not.toHaveBeenCalled();
        idle.unmount();
        const recording = mount(<PromptBar onVoice={onVoice} onVoiceEnd={onVoiceEnd} recording />);
        act(() => {
            recording.container.querySelector<HTMLButtonElement>('[aria-label="Voice input"]')!.click();
        });
        expect(onVoice).toHaveBeenCalledTimes(1);
        expect(onVoiceEnd).toHaveBeenCalledTimes(1);
        recording.unmount();
    });
});
