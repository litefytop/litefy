"use client";
import * as React from "react";

export interface NumberRangeValue {
    start: string | null;
    end: string | null;
}

export interface NumberRangeInputProps {
    value: NumberRangeValue;
    onValueChange?: (value: NumberRangeValue) => void;
    startPlaceholder?: string;
    endPlaceholder?: string;
    maxLength?: number;
    disabled?: boolean;
    className?: string;
    style?: React.CSSProperties;
    classNames?: {
        input?: string;
        separator?: string;
    };
    styles?: {
        input?: React.CSSProperties;
        separator?: React.CSSProperties;
    };
}

export function NumberRangeInput({
    value,
    onValueChange,
    startPlaceholder,
    endPlaceholder,
    maxLength,
    disabled,
    className,
    style,
    classNames,
    styles,
}: NumberRangeInputProps) {
    const commit = (part: "start" | "end", text: string) => {
        onValueChange?.({ ...value, [part]: text ? text : null });
    };

    return (
        <div
            className={className}
            style={style}
            data-disabled={disabled || undefined}
        >
            <input
                value={value.start ?? ""}
                onChange={(event) => commit("start", event.target.value)}
                placeholder={startPlaceholder}
                aria-label={startPlaceholder}
                inputMode="numeric"
                maxLength={maxLength}
                disabled={disabled}
                className={classNames?.input}
                style={styles?.input}
            />
            <span className={classNames?.separator} style={styles?.separator} aria-hidden>
                -
            </span>
            <input
                value={value.end ?? ""}
                onChange={(event) => commit("end", event.target.value)}
                placeholder={endPlaceholder}
                aria-label={endPlaceholder}
                inputMode="numeric"
                maxLength={maxLength}
                disabled={disabled}
                className={classNames?.input}
                style={styles?.input}
            />
        </div>
    );
}
