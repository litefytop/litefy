import { Waveform as WaveformHeadless } from "../components/waveform";
import type { WaveformProps } from "../components/waveform";
import { cn, mergeSlots } from "../utils/cn";

const rootClasses = "inline-flex min-w-0 items-center justify-center gap-x-1";

const barClasses =
    "w-0.5 h-4 shrink-0 origin-center rounded-pill bg-foreground " +
    "transition-transform duration-sm ease-frame";

const skinClassNames = {
    bar: barClasses,
};

export function Waveform({ className, classNames, styles, ...props }: WaveformProps) {
    return (
        <WaveformHeadless
            {...props}
            className={/* @__PURE__ */ cn(rootClasses, className)}
            classNames={mergeSlots(skinClassNames, classNames)}
            styles={styles}
        />
    );
}
