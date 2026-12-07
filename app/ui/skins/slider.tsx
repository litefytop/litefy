"use client";
import { Slider as SliderHeadless } from "../components/slider";
import type { SliderProps } from "../components/slider";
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
    /* @__PURE__ */ cn(
        "relative min-w-0 max-w-full",
        !vertical && variant === "default" && "w-full",
        rootVariantClasses[variant][vertical ? "vertical" : "horizontal"],
    );
const sliderRootDisabledClasses = (variant: SliderVariant, vertical: boolean) =>
    /* @__PURE__ */ cn(sliderRootClasses(variant, vertical), "cursor-not-allowed");

const cellThumbLayoutClasses =
    "z-20 absolute block touch-none rounded-pill outline-none " +
    "after:content-[''] after:absolute after:left-1/2 after:top-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-pill";
const cellThumbHorizontalLayoutClasses = /* @__PURE__ */ cn(cellThumbLayoutClasses, "h-control w-6 after:h-5 after:w-[3px]");
const cellThumbVerticalLayoutClasses = /* @__PURE__ */ cn(cellThumbLayoutClasses, "w-control h-6 after:h-[3px] after:w-5");
const cellThumbHorizontalClasses = /* @__PURE__ */ cn(cellThumbHorizontalLayoutClasses, "after:bg-primary cursor-grab active:cursor-grabbing");
const cellThumbVerticalClasses = /* @__PURE__ */ cn(cellThumbVerticalLayoutClasses, "after:bg-primary cursor-grab active:cursor-grabbing");
const cellThumbHorizontalDisabledClasses = /* @__PURE__ */ cn(cellThumbHorizontalLayoutClasses, "after:bg-disabled-foreground cursor-not-allowed");
const cellThumbVerticalDisabledClasses = /* @__PURE__ */ cn(cellThumbVerticalLayoutClasses, "after:bg-disabled-foreground cursor-not-allowed");
const hideIndicatorClasses = "after:hidden";

const textClassesByState = (normal: string, disabledClasses: string) =>
    ({ disabled }: SlotState) => disabled ? disabledClasses : normal;

const cellLabelHorizontalClasses = /* @__PURE__ */ textClassesByState(
    "z-10 absolute whitespace-nowrap px-3 py-1 text-xs text-muted-foreground start-0",
    "z-10 absolute whitespace-nowrap px-3 py-1 text-xs text-disabled-foreground start-0",
);
const cellValueNormalClasses = "z-10 absolute pointer-events-none whitespace-nowrap px-3 py-1 text-xs tabular-nums text-muted-foreground";
const cellValueDisabledClasses = "z-10 absolute pointer-events-none whitespace-nowrap px-3 py-1 text-xs tabular-nums text-disabled-foreground";
const cellValueHorizontalClasses = /* @__PURE__ */ textClassesByState(/* @__PURE__ */ cn(cellValueNormalClasses, "end-0"), /* @__PURE__ */ cn(cellValueDisabledClasses, "end-0"));
const cellValueVerticalClasses = /* @__PURE__ */ textClassesByState(/* @__PURE__ */ cn(cellValueNormalClasses, "top-0 inset-x-0 text-center"), /* @__PURE__ */ cn(cellValueDisabledClasses, "top-0 inset-x-0 text-center"));

const labelClasses = "shrink-0 whitespace-nowrap text-xs text-foreground";
const labelDisabledClasses = "shrink-0 whitespace-nowrap text-xs text-disabled-foreground";
const valueLayoutClasses = "pointer-events-none shrink-0 whitespace-nowrap text-xs tabular-nums";
const valueClasses = /* @__PURE__ */ cn(valueLayoutClasses, "text-foreground");
const valueDisabledClasses = /* @__PURE__ */ cn(valueLayoutClasses, "text-disabled-foreground");

const trackBaseClasses = "relative touch-none select-none";
const trackDefaultHorizontalClasses = /* @__PURE__ */ cn(trackBaseClasses, "rounded-pill bg-muted h-1 w-112 grow min-w-0 max-w-112");
const trackDefaultHorizontalDisabledClasses = /* @__PURE__ */ cn(trackBaseClasses, "rounded-pill bg-disabled h-1 w-112 grow min-w-0 max-w-112");
const trackDefaultVerticalClasses = /* @__PURE__ */ cn(trackBaseClasses, "rounded-pill bg-muted w-1 h-64 shrink-0");
const trackDefaultVerticalDisabledClasses = /* @__PURE__ */ cn(trackBaseClasses, "rounded-pill bg-disabled w-1 h-64 shrink-0");
const trackCellFaceClasses = "rounded-sm border-frame border-border shadow-frame overflow-hidden";
const trackCellHorizontalClasses = /* @__PURE__ */ cn(trackBaseClasses, trackCellFaceClasses, "focus-within:focus-ring bg-muted text-muted-foreground h-control w-full min-w-0 max-w-112");
const trackCellHorizontalDisabledClasses = /* @__PURE__ */ cn(trackBaseClasses, trackCellFaceClasses, "bg-disabled text-disabled-foreground h-control w-full min-w-0 max-w-112");
const trackCellVerticalClasses = /* @__PURE__ */ cn(trackBaseClasses, trackCellFaceClasses, "focus-within:focus-ring bg-muted text-muted-foreground w-control h-64 shrink-0");
const trackCellVerticalDisabledClasses = /* @__PURE__ */ cn(trackBaseClasses, trackCellFaceClasses, "bg-disabled text-disabled-foreground w-control h-64 shrink-0");

const defaultThumbLayoutClasses =
    "absolute block size-6 rounded-pill touch-none " +
    "border-frame border-border shadow-base motion-frame";
const defaultThumbClasses = /* @__PURE__ */ cn(
    defaultThumbLayoutClasses,
    "cursor-grab active:cursor-grabbing bg-background",
    "active:bg-accent focus-visible:focus-ring thumb-hit",
);
const defaultThumbDisabledClasses = /* @__PURE__ */ cn(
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
        variant === "cell" ? /* @__PURE__ */ cn(cellThumbNormal, hideIndicator && hideIndicatorClasses) : defaultThumbClasses,
        variant === "cell" ? /* @__PURE__ */ cn(cellThumbDisabled, hideIndicator && hideIndicatorClasses) : defaultThumbDisabledClasses,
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
            className={/* @__PURE__ */ cn(disabled ? sliderRootDisabledClasses(variant, vertical) : sliderRootClasses(variant, vertical), className)}
            classNames={mergeStateSlots(sliderSlots(variant, vertical, hideIndicator), classNames)}
        />
    );
}