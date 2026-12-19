"use client";
import * as React from "react";
import { useMotionPreference } from "../utils/use-motion-preference";

export interface WaveformClassNames {
    root?: string;
    bar?: string;
}

export interface WaveformStyles {
    root?: React.CSSProperties;
    bar?: React.CSSProperties;
}

export interface WaveformProps extends Omit<React.ComponentProps<"div">, "className" | "children"> {
    active?: boolean;
    bars?: number;
    seed?: number;
    step?: number;
    label?: string;
    className?: string;
    classNames?: WaveformClassNames;
    styles?: WaveformStyles;
}

const WAVE_PATTERNS: number[][] = [
    [0.2, 0.45, 0.7, 0.95, 0.75, 0.5, 0.3, 0.55, 0.85, 1, 0.8, 0.6, 0.35, 0.5, 0.7, 0.9],
    [0.6, 0.9, 0.65, 0.35, 0.5, 0.8, 1, 0.75, 0.45, 0.3, 0.55, 0.85, 0.7, 0.4, 0.6, 0.95],
    [0.3, 0.6, 0.9, 0.7, 0.4, 0.55, 0.85, 1, 0.7, 0.45, 0.6, 0.9, 0.65, 0.35, 0.5, 0.8],
    [0.85, 0.55, 0.3, 0.5, 0.75, 1, 0.8, 0.6, 0.35, 0.65, 0.95, 0.7, 0.45, 0.6, 0.9, 0.5],
    [0.45, 0.75, 1, 0.7, 0.4, 0.6, 0.85, 0.55, 0.3, 0.5, 0.8, 1, 0.65, 0.4, 0.7, 0.9],
];

const MIN_SCALE = 0.15;

function patternFor(seed: number): number[] {
    const count = WAVE_PATTERNS.length;
    const index = ((seed % count) + count) % count;
    return WAVE_PATTERNS[index]!;
}

export function Waveform({
    active = false,
    bars = 24,
    seed = 0,
    step = 90,
    label = "Recording",
    className,
    classNames,
    styles,
    ...props
}: WaveformProps) {
    const { reduced } = useMotionPreference();
    const playing = active && !reduced;
    const barCount = Math.max(1, Math.floor(bars));
    const stepMs = Math.max(16, Math.floor(step));
    const [tick, setTick] = React.useState(0);

    React.useEffect(() => {
        if (!playing)
            return;
        const id = window.setInterval(() => setTick((value) => value + 1), stepMs);
        return () => window.clearInterval(id);
    }, [playing, stepMs]);

    const pattern = patternFor(seed);
    const length = pattern.length;
    const values = Array.from({ length: barCount }, (_, index) => ({
        id: `bar-${index}`,
        scale: Math.max(MIN_SCALE, pattern[(index + tick) % length]!),
    }));

    return (
        <div
            {...props}
            role="img"
            aria-label={label}
            data-active={active ? "true" : "false"}
            data-playing={playing ? "true" : "false"}
            className={className}
            style={styles?.root}
        >
            {values.map((bar) => (
                <span
                    key={bar.id}
                    aria-hidden="true"
                    data-wave-bar=""
                    className={classNames?.bar}
                    style={{ ...styles?.bar, transform: `scaleY(${bar.scale})` }}
                />
            ))}
        </div>
    );
}
