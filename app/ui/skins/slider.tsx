"use client";
import { Slider as SliderHeadless } from "@/ui";
import type { SliderProps } from "@/ui";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";

export type SliderVariant = "default" | "cell";

const rootVariantClasses: Record<SliderVariant, Record<"horizontal" | "vertical", string>> = {
    default: {
        horizontal: "flex items-center gap-3",
        vertical: "flex flex-col-reverse items-center gap-3",
    },
    cell: {
        horizontal: "flex w-full min-w-0 max-w-full",
        vertical: "flex w-fit min-w-0 max-w-full",
    },
};

const sliderRootClasses = (variant: SliderVariant, vertical: boolean) =>
    cn(
        "relative min-w-0 max-w-full",
        !vertical && variant === "default" && "w-full",
        rootVariantClasses[variant][vertical ? "vertical" : "horizontal"],
    );
const sliderRootDisabledClasses = (variant: SliderVariant, vertical: boolean) =>
    cn(sliderRootClasses(variant, vertical), "cursor-not-allowed");

const cellThumbLayoutClasses =
    "z-20 absolute block touch-none rounded-pill outline-none";
const cellThumbHorizontalLayoutClasses = cn(cellThumbLayoutClasses, "h-control w-6");
const cellThumbVerticalLayoutClasses = cn(cellThumbLayoutClasses, "w-control h-6");
const cellThumbHorizontalClasses = cn(cellThumbHorizontalLayoutClasses, "cursor-grab active:cursor-grabbing");
const cellThumbVerticalClasses = cn(cellThumbVerticalLayoutClasses, "cursor-grab active:cursor-grabbing");
const cellThumbHorizontalDisabledClasses = cn(cellThumbHorizontalLayoutClasses, "cursor-not-allowed");
const cellThumbVerticalDisabledClasses = cn(cellThumbVerticalLayoutClasses, "cursor-not-allowed");

const textClassesByState = (normal: string, disabledClasses: string) =>
    ({ disabled }: SlotState) => disabled ? disabledClasses : normal;

const cellLabelNormalClasses = "z-10 absolute whitespace-nowrap bg-surface text-surface-fg px-3 py-1 text-xs";
const cellLabelDisabledClasses = "z-10 absolute whitespace-nowrap bg-disabled text-disabled-fg px-3 py-1 text-xs";
const cellValueNormalClasses = "z-10 absolute pointer-events-none whitespace-nowrap bg-surface text-surface-fg px-3 py-1 text-xs tabular-nums";
const cellValueDisabledClasses = "z-10 absolute pointer-events-none whitespace-nowrap bg-disabled text-disabled-fg px-3 py-1 text-xs tabular-nums";
const cellLabelHorizontalClasses = textClassesByState(cn(cellLabelNormalClasses, "start-0"), cn(cellLabelDisabledClasses, "start-0"));
const cellLabelVerticalClasses = textClassesByState(cn(cellLabelNormalClasses, "bottom-0 [writing-mode:vertical-rl]"), cn(cellLabelDisabledClasses, "bottom-0 [writing-mode:vertical-rl]"));
const cellValueHorizontalClasses = textClassesByState(cn(cellValueNormalClasses, "end-0"), cn(cellValueDisabledClasses, "end-0"));
const cellValueVerticalClasses = textClassesByState(cn(cellValueNormalClasses, "top-0 [writing-mode:vertical-rl]"), cn(cellValueDisabledClasses, "top-0 [writing-mode:vertical-rl]"));

const labelClasses = "shrink-0 whitespace-nowrap text-xs text-foreground";
const labelDisabledClasses = "shrink-0 whitespace-nowrap text-xs text-disabled-fg";
const valueLayoutClasses = "pointer-events-none shrink-0 whitespace-nowrap text-xs tabular-nums";
const valueClasses = cn(valueLayoutClasses, "text-foreground");
const valueDisabledClasses = cn(valueLayoutClasses, "text-disabled-fg");

const trackBaseClasses = "relative touch-none select-none";
const trackDefaultHorizontalClasses = cn(trackBaseClasses, "rounded-pill bg-border h-1 w-112 grow min-w-0 max-w-112");
const trackDefaultHorizontalDisabledClasses = cn(trackBaseClasses, "rounded-pill bg-disabled h-1 w-112 grow min-w-0 max-w-112");
const trackDefaultVerticalClasses = cn(trackBaseClasses, "rounded-pill bg-border w-1 h-64 shrink-0");
const trackDefaultVerticalDisabledClasses = cn(trackBaseClasses, "rounded-pill bg-disabled w-1 h-64 shrink-0");
const trackCellFaceClasses = "rounded-sm border-frame border-border shadow-frame";
const trackCellHorizontalClasses = cn(trackBaseClasses, trackCellFaceClasses, "focus-within:focus-ring bg-surface text-surface-fg h-control w-full min-w-0 max-w-112");
const trackCellHorizontalDisabledClasses = cn(trackBaseClasses, trackCellFaceClasses, "bg-disabled text-disabled-fg h-control w-full min-w-0 max-w-112");
const trackCellVerticalClasses = cn(trackBaseClasses, trackCellFaceClasses, "focus-within:focus-ring bg-surface text-surface-fg w-control h-64 shrink-0");
const trackCellVerticalDisabledClasses = cn(trackBaseClasses, trackCellFaceClasses, "bg-disabled text-disabled-fg w-control h-64 shrink-0");

const defaultThumbLayoutClasses =
    "absolute block size-6 rounded-pill touch-none " +
    "border-frame border-border shadow-base motion-frame";
const defaultThumbClasses = cn(
    defaultThumbLayoutClasses,
    "cursor-grab active:cursor-grabbing bg-accent",
    "active:bg-hover focus-visible:focus-ring thumb-hit",
);
const defaultThumbDisabledClasses = cn(
    defaultThumbLayoutClasses,
    "cursor-not-allowed bg-disabled",
);

const trackClassesByState = (normal: string, disabledClasses: string) =>
    ({ disabled }: SlotState) => disabled ? disabledClasses : normal;
const fillClassesByState = (normal: string, disabledClasses: string) =>
    ({ disabled }: SlotState) => disabled ? disabledClasses : normal;
const thumbClassesByState = (normal: string, disabledClasses: string) =>
    ({ disabled }: SlotState) => disabled ? disabledClasses : normal;

const sliderSlots = (variant: SliderVariant, vertical: boolean) => ({
    label: variant === "cell"
        ? (vertical ? cellLabelVerticalClasses : cellLabelHorizontalClasses)
        : textClassesByState(labelClasses, labelDisabledClasses),
    value: variant === "cell"
        ? (vertical ? cellValueVerticalClasses : cellValueHorizontalClasses)
        : textClassesByState(valueClasses, valueDisabledClasses),
    bubble: "hidden",
    track: trackClassesByState(
        variant === "cell"
            ? (vertical ? trackCellVerticalClasses : trackCellHorizontalClasses)
            : (vertical ? trackDefaultVerticalClasses : trackDefaultHorizontalClasses),
        variant === "cell"
            ? (vertical ? trackCellVerticalDisabledClasses : trackCellHorizontalDisabledClasses)
            : (vertical ? trackDefaultVerticalDisabledClasses : trackDefaultHorizontalDisabledClasses),
    ),
    fill: fillClassesByState(
        variant === "cell" ? "absolute rounded-sm bg-primary" : "absolute rounded-pill bg-primary",
        variant === "cell" ? "absolute rounded-sm bg-disabled" : "absolute rounded-pill bg-disabled",
    ),
    thumb: thumbClassesByState(
        variant === "cell"
            ? (vertical ? cellThumbVerticalClasses : cellThumbHorizontalClasses)
            : defaultThumbClasses,
        variant === "cell"
            ? (vertical ? cellThumbVerticalDisabledClasses : cellThumbHorizontalDisabledClasses)
            : defaultThumbDisabledClasses,
    ),
});

export function Slider({ orientation, className, classNames, disabled, ...props }: SliderProps & { "data-variant"?: SliderVariant }) {
    const variant: SliderVariant = props["data-variant"] === "cell" ? "cell" : "default";
    const vertical = orientation === "vertical";
    return (
        <SliderHeadless
            {...props}
            orientation={orientation}
            labelPlacement={variant === "cell" ? "inside" : "outside"}
            disabled={disabled}
            className={cn(disabled ? sliderRootDisabledClasses(variant, vertical) : sliderRootClasses(variant, vertical), className)}
            classNames={mergeStateSlots(sliderSlots(variant, vertical), classNames)}
        />
    );
}