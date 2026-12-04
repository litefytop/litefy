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
    "z-20 absolute block touch-none rounded-pill outline-none " +
    "after:content-[''] after:absolute after:left-1/2 after:top-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-pill";
const cellThumbHorizontalLayoutClasses = cn(cellThumbLayoutClasses, "h-control w-6 after:h-5 after:w-[3px]");
const cellThumbVerticalLayoutClasses = cn(cellThumbLayoutClasses, "w-control h-6 after:h-[3px] after:w-5");
const cellThumbHorizontalClasses = cn(cellThumbHorizontalLayoutClasses, "after:bg-primary cursor-grab active:cursor-grabbing");
const cellThumbVerticalClasses = cn(cellThumbVerticalLayoutClasses, "after:bg-primary cursor-grab active:cursor-grabbing");
const cellThumbHorizontalDisabledClasses = cn(cellThumbHorizontalLayoutClasses, "after:bg-disabled-foreground cursor-not-allowed");
const cellThumbVerticalDisabledClasses = cn(cellThumbVerticalLayoutClasses, "after:bg-disabled-foreground cursor-not-allowed");
const hideIndicatorClasses = "after:hidden";

const textClassesByState = (normal: string, disabledClasses: string) =>
    ({ disabled }: SlotState) => disabled ? disabledClasses : normal;

const cellLabelHorizontalClasses = textClassesByState(
    "z-10 absolute whitespace-nowrap px-3 py-1 text-xs text-muted-foreground start-0",
    "z-10 absolute whitespace-nowrap px-3 py-1 text-xs text-disabled-foreground start-0",
);
const cellValueNormalClasses = "z-10 absolute pointer-events-none whitespace-nowrap px-3 py-1 text-xs tabular-nums text-muted-foreground";
const cellValueDisabledClasses = "z-10 absolute pointer-events-none whitespace-nowrap px-3 py-1 text-xs tabular-nums text-disabled-foreground";
const cellValueHorizontalClasses = textClassesByState(cn(cellValueNormalClasses, "end-0"), cn(cellValueDisabledClasses, "end-0"));
const cellValueVerticalClasses = textClassesByState(cn(cellValueNormalClasses, "top-0 inset-x-0 text-center"), cn(cellValueDisabledClasses, "top-0 inset-x-0 text-center"));

const labelClasses = "shrink-0 whitespace-nowrap text-xs text-foreground";
const labelDisabledClasses = "shrink-0 whitespace-nowrap text-xs text-disabled-foreground";
const valueLayoutClasses = "pointer-events-none shrink-0 whitespace-nowrap text-xs tabular-nums";
const valueClasses = cn(valueLayoutClasses, "text-foreground");
const valueDisabledClasses = cn(valueLayoutClasses, "text-disabled-foreground");

const trackBaseClasses = "relative touch-none select-none";
const trackDefaultHorizontalClasses = cn(trackBaseClasses, "rounded-pill bg-border h-1 w-112 grow min-w-0 max-w-112");
const trackDefaultHorizontalDisabledClasses = cn(trackBaseClasses, "rounded-pill bg-disabled h-1 w-112 grow min-w-0 max-w-112");
const trackDefaultVerticalClasses = cn(trackBaseClasses, "rounded-pill bg-border w-1 h-64 shrink-0");
const trackDefaultVerticalDisabledClasses = cn(trackBaseClasses, "rounded-pill bg-disabled w-1 h-64 shrink-0");
const trackCellFaceClasses = "rounded-sm border-frame border-border shadow-frame overflow-hidden";
const trackCellHorizontalClasses = cn(trackBaseClasses, trackCellFaceClasses, "focus-within:focus-ring bg-muted text-muted-foreground h-control w-full min-w-0 max-w-112");
const trackCellHorizontalDisabledClasses = cn(trackBaseClasses, trackCellFaceClasses, "bg-disabled text-disabled-foreground h-control w-full min-w-0 max-w-112");
const trackCellVerticalClasses = cn(trackBaseClasses, trackCellFaceClasses, "focus-within:focus-ring bg-muted text-muted-foreground w-control h-64 shrink-0");
const trackCellVerticalDisabledClasses = cn(trackBaseClasses, trackCellFaceClasses, "bg-disabled text-disabled-foreground w-control h-64 shrink-0");

const defaultThumbLayoutClasses =
    "absolute block size-6 rounded-pill touch-none " +
    "border-frame border-border shadow-base motion-frame";
const defaultThumbClasses = cn(
    defaultThumbLayoutClasses,
    "cursor-grab active:cursor-grabbing bg-background",
    "active:bg-accent focus-visible:focus-ring thumb-hit",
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

const sliderSlots = (variant: SliderVariant, vertical: boolean, hideIndicator: boolean) => {
    const cellThumbNormal = vertical ? cellThumbVerticalClasses : cellThumbHorizontalClasses;
    const cellThumbDisabled = vertical ? cellThumbVerticalDisabledClasses : cellThumbHorizontalDisabledClasses;
    return {
    label: variant === "cell"
        ? cellLabelHorizontalClasses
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
        variant === "cell" ? "absolute bg-primary/15" : "absolute rounded-pill bg-primary",
        variant === "cell" ? "absolute bg-disabled" : "absolute rounded-pill bg-disabled",
    ),
    thumb: thumbClassesByState(
        variant === "cell" ? cn(cellThumbNormal, hideIndicator && hideIndicatorClasses) : defaultThumbClasses,
        variant === "cell" ? cn(cellThumbDisabled, hideIndicator && hideIndicatorClasses) : defaultThumbDisabledClasses,
    ),
    };
};

export function Slider({ orientation, className, classNames, disabled, hideIndicator = false, ...props }: SliderProps & { "data-variant"?: SliderVariant; hideIndicator?: boolean }) {
    const variant: SliderVariant = props["data-variant"] === "cell" ? "cell" : "default";
    const vertical = orientation === "vertical";
    return (
        <SliderHeadless
            {...props}
            orientation={orientation}
            labelPlacement={variant === "cell" ? "inside" : "outside"}
            disabled={disabled}
            className={cn(disabled ? sliderRootDisabledClasses(variant, vertical) : sliderRootClasses(variant, vertical), className)}
            classNames={mergeStateSlots(sliderSlots(variant, vertical, hideIndicator), classNames)}
        />
    );
}