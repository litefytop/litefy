"use client";
import * as React from "react";
import { PlusIcon } from "../icons/icon-plus";
import { MicIcon } from "../icons/icon-mic";
import { ArrowUpIcon } from "../icons/icon-arrow-up";
import { XIcon } from "../icons/icon-x";
import { ChevronDownIcon } from "../icons/icon-chevron-down";
import { Button } from "./button";
import { DropdownMenu, type DropdownMenuProps } from "./dropdown-menu";
import { TooltipContent, useTooltipWiring } from "./tooltip";
import { Waveform } from "./waveform";
import type { MenuConfig, MenuItemConfig } from "./menu";

type PromptBarMenuClassNames = NonNullable<DropdownMenuProps["classNames"]>;

export interface PromptBarClassNames {
    root?: string;
    input?: string;
    toolbar?: string;
    leading?: string;
    trailing?: string;
    model?: string;
    modelText?: string;
    recordingWave?: string;
    attach?: string;
    voice?: string;
    voiceHint?: string;
    voiceHintKey?: string;
    send?: string;
    stop?: string;
    icon?: string;
}

export interface PromptBarStyles {
    root?: React.CSSProperties;
    input?: React.CSSProperties;
    toolbar?: React.CSSProperties;
    leading?: React.CSSProperties;
    trailing?: React.CSSProperties;
}

type TextAreaEventHandlers = Pick<
    React.ComponentProps<"textarea">,
    "onChange" | "onKeyDown" | "onKeyUp" | "onCompositionStart" | "onCompositionEnd"
>;

export interface PromptBarProps
    extends Omit<
        React.ComponentProps<"div">,
        | "className"
        | "onSubmit"
        | "children"
        | "onChange"
        | "onKeyDown"
        | "onKeyUp"
        | "onCompositionStart"
        | "onCompositionEnd"
    >, TextAreaEventHandlers {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    onSubmit?: (value: string) => void;
    attachItems?: MenuConfig[];
    onAttachSelect?: (item: MenuItemConfig) => void;
    onAttach?: () => void;
    onVoice?: () => void;
    onVoiceEnd?: () => void;
    onStop?: () => void;
    modelLabel?: string;
    modelItems?: MenuConfig[];
    onModelSelect?: (item: MenuItemConfig) => void;
    modelLabelAria?: string;
    menuClassNames?: PromptBarMenuClassNames;
    recording?: boolean;
    loading?: boolean;
    disabled?: boolean;
    rows?: number;
    placeholder?: string;
    inputLabel?: string;
    attachLabel?: string;
    voiceLabel?: string;
    sendLabel?: string;
    stopLabel?: string;
    leading?: React.ReactNode;
    trailing?: React.ReactNode;
    modelNode?: React.ReactNode;
    attachNode?: React.ReactNode;
    voiceNode?: React.ReactNode;
    sendNode?: React.ReactNode;
    stopNode?: React.ReactNode;
    className?: string;
    classNames?: PromptBarClassNames;
    styles?: PromptBarStyles;
}

export function PromptBar({
    value: controlledValue,
    defaultValue = "",
    onValueChange,
    onSubmit,
    attachItems,
    onAttachSelect,
    onAttach,
    onVoice,
    onVoiceEnd,
    onStop,
    modelLabel,
    modelItems,
    onModelSelect,
    modelLabelAria = "Select model",
    menuClassNames,
    recording = false,
    loading = false,
    disabled = false,
    rows = 2,
    placeholder,
    inputLabel,
    attachLabel = "Add attachment",
    voiceLabel = "Voice input",
    sendLabel = "Send message",
    stopLabel = "Stop generating",
    leading,
    trailing,
    modelNode,
    attachNode,
    voiceNode,
    sendNode,
    stopNode,
    className,
    classNames,
    styles,
    onKeyDown,
    onKeyUp,
    onChange,
    onCompositionStart,
    onCompositionEnd,
    ...props
}: PromptBarProps) {
    const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
    const isControlled = controlledValue !== undefined;
    const value = isControlled ? controlledValue : uncontrolledValue;
    const composingRef = React.useRef(false);
    const altVoiceRef = React.useRef(false);
    const empty = value.trim().length === 0;
    const voiceHintId = `voice-hint-${React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "")}`;
    const voiceHintAnchor = `--voice-hint-${voiceHintId}`;
    const voiceHintWiring = useTooltipWiring({ popoverId: voiceHintId, anchorName: voiceHintAnchor, delay: 0 });

    const handleChange: React.ChangeEventHandler<HTMLTextAreaElement> = (event) => {
        const next = event.currentTarget.value;
        if (!isControlled) setUncontrolledValue(next);
        onValueChange?.(next);
        onChange?.(event);
    };

    const submit = React.useCallback(() => {
        if (disabled || loading || value.trim().length === 0) return;
        onSubmit?.(value);
        if (!isControlled) setUncontrolledValue("");
    }, [disabled, loading, value, onSubmit, isControlled]);

    const handleKeyDown: React.KeyboardEventHandler<HTMLTextAreaElement> = (event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        if (event.key === "Alt" && !event.repeat && onVoice && !recording) {
            altVoiceRef.current = true;
            onVoice();
            return;
        }
        if (event.key !== "Enter" || event.shiftKey || composingRef.current) return;
        const native = event.nativeEvent as KeyboardEvent & { isComposing?: boolean };
        if (native.isComposing || native.keyCode === 229) return;
        event.preventDefault();
        submit();
    };

    const handleKeyUp: React.KeyboardEventHandler<HTMLTextAreaElement> = (event) => {
        onKeyUp?.(event);
        if (event.defaultPrevented) return;
        if (event.key === "Alt" && altVoiceRef.current) {
            altVoiceRef.current = false;
            onVoiceEnd?.();
        }
    };

    const handleCompositionStart: React.CompositionEventHandler<HTMLTextAreaElement> = (event) => {
        composingRef.current = true;
        onCompositionStart?.(event);
    };
    const handleCompositionEnd: React.CompositionEventHandler<HTMLTextAreaElement> = (event) => {
        composingRef.current = false;
        onCompositionEnd?.(event);
    };

    const rootClassName = [classNames?.root, className].filter(Boolean).join(" ") || undefined;

    return (
        <div
            {...props}
            role="group"
            data-loading={loading ? "true" : "false"}
            data-disabled={disabled ? "true" : "false"}
            data-empty={empty ? "true" : "false"}
            data-recording={recording ? "true" : "false"}
            className={rootClassName}
            style={styles?.root}
        >
            <textarea
                rows={rows}
                value={value}
                disabled={disabled}
                placeholder={placeholder}
                aria-label={inputLabel ?? placeholder ?? "Message"}
                data-empty={empty ? "true" : "false"}
                className={classNames?.input}
                style={styles?.input}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                onKeyUp={handleKeyUp}
                onCompositionStart={handleCompositionStart}
                onCompositionEnd={handleCompositionEnd}
            />
            <div className={classNames?.toolbar} style={styles?.toolbar} data-slot="toolbar">
                <div className={classNames?.leading} style={styles?.leading} data-slot="leading">
                    {attachItems && (
                        <DropdownMenu
                            aria-label={attachLabel}
                            className={classNames?.attach}
                            alignX="start"
                            placement={{ side: "top", align: "start" }}
                            classNames={menuClassNames}
                            items={attachItems}
                            onSelect={onAttachSelect}
                            trigger={attachNode ?? <PlusIcon className={classNames?.icon} aria-hidden="true" />}
                        />
                    )}
                    {!attachItems && onAttach && (
                        <Button
                            type="button"
                            aria-label={attachLabel}
                            className={classNames?.attach}
                            icon={attachNode ?? <PlusIcon className={classNames?.icon} aria-hidden="true" />}
                            onClick={onAttach}
                        />
                    )}
                    {modelLabel !== undefined && (
                        <DropdownMenu
                            aria-label={modelLabelAria}
                            className={classNames?.model}
                            alignX="start"
                            placement={{ side: "top", align: "start" }}
                            classNames={menuClassNames}
                            items={modelItems ?? []}
                            onSelect={onModelSelect}
                            trigger={
                                modelNode ?? (
                                    <>
                                        <span className={classNames?.modelText}>{modelLabel}</span>
                                        <ChevronDownIcon className={classNames?.icon} aria-hidden="true" />
                                    </>
                                )
                            }
                        />
                    )}
                    {leading}
                </div>
                <div className={classNames?.trailing} style={styles?.trailing} data-slot="trailing">
                    {trailing}
                    {onVoice && (
                        <span className="relative inline-flex">
                            <Button
                                type="button"
                                aria-label={voiceLabel}
                                aria-describedby={voiceHintId}
                                className={classNames?.voice}
                                icon={
                                    voiceNode ?? (
                                        recording ? (
                                            <Waveform
                                                active
                                                aria-hidden="true"
                                                bars={5}
                                                className={classNames?.recordingWave}
                                            />
                                        ) : (
                                            <MicIcon className={classNames?.icon} aria-hidden="true" />
                                        )
                                    )
                                }
                                onClick={() => {
                                    if (recording) onVoiceEnd?.();
                                    else onVoice?.();
                                }}
                                onFocus={(event) => {
                                    if (event.currentTarget.matches(":focus-visible")) voiceHintWiring.focus();
                                }}
                                onBlur={() => voiceHintWiring.blur()}
                            />
                            <span aria-hidden data-anchor-name={voiceHintAnchor} className="pointer-events-none absolute left-1/2 top-0 size-0"/>
                            <TooltipContent
                                id={voiceHintId}
                                anchorName={voiceHintAnchor}
                                delay={0}
                                className={classNames?.voiceHint}
                            >
                                <kbd className={classNames?.voiceHintKey}>Alt</kbd>
                            </TooltipContent>
                        </span>
                    )}
                    {loading ? (
                        <Button
                            type="button"
                            aria-label={stopLabel}
                            aria-busy="true"
                            className={classNames?.stop}
                            icon={stopNode ?? <XIcon className={classNames?.icon} aria-hidden="true" />}
                            onClick={onStop}
                        />
                    ) : (
                        <Button
                            type="button"
                            aria-label={sendLabel}
                            disabled={disabled || empty}
                            aria-disabled={disabled || empty}
                            className={classNames?.send}
                            icon={sendNode ?? <ArrowUpIcon className={classNames?.icon} aria-hidden="true" />}
                            onClick={submit}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
