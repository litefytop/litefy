"use client";
import { Slider as SliderHeadless } from "../components/slider";
import type { SliderProps } from "../components/slider";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";

export type SliderVariant = "default" | "cell";

/* 两套外观各自成面（用户定 2026-12-13 拆冲突域）：default（裸轨）与 cell（单元格轨）
   各写各的槽位与根布局，不在槽里按 variant 三元选择——加第三套外观时只加一个面，不改既有面 */
type SliderFaceArgs = { vertical: boolean; hideIndicator: boolean };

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
  ({ disabled }: SlotState) => (disabled ? disabledClasses : normal);

const cellLabelClasses = /* @__PURE__ */ textClassesByState(
  "z-10 absolute whitespace-nowrap px-3 py-1 text-xs typo-secondary start-0",
  "z-10 absolute whitespace-nowrap px-3 py-1 text-xs text-disabled-foreground start-0",
);
const cellValueNormalClasses = "z-10 absolute pointer-events-none whitespace-nowrap px-3 py-1 text-xs tabular-nums typo-secondary";
const cellValueDisabledClasses = "z-10 absolute pointer-events-none whitespace-nowrap px-3 py-1 text-xs tabular-nums text-disabled-foreground";
const cellValueHorizontalClasses = /* @__PURE__ */ textClassesByState(/* @__PURE__ */ cn(cellValueNormalClasses, "end-0"), /* @__PURE__ */ cn(cellValueDisabledClasses, "end-0"));
const cellValueVerticalClasses = /* @__PURE__ */ textClassesByState(/* @__PURE__ */ cn(cellValueNormalClasses, "top-0 inset-x-0 text-center"), /* @__PURE__ */ cn(cellValueDisabledClasses, "top-0 inset-x-0 text-center"));

const labelClasses = "shrink-0 whitespace-nowrap text-xs text-foreground";
const labelDisabledClasses = "shrink-0 whitespace-nowrap text-xs text-disabled-foreground";
const valueLayoutClasses = "pointer-events-none shrink-0 whitespace-nowrap text-xs tabular-nums";
const valueClasses = /* @__PURE__ */ cn(valueLayoutClasses, "text-foreground");
const valueDisabledClasses = /* @__PURE__ */ cn(valueLayoutClasses, "text-disabled-foreground");

const trackBaseClasses = "relative touch-none select-none";
const trackDefaultHorizontalClasses = /* @__PURE__ */ cn(trackBaseClasses, "rounded-pill bg-track shadow-track h-1 w-80 grow min-w-0");
const trackDefaultHorizontalDisabledClasses = /* @__PURE__ */ cn(trackBaseClasses, "rounded-pill bg-disabled h-1 w-80 grow min-w-0");
const trackDefaultVerticalClasses = /* @__PURE__ */ cn(trackBaseClasses, "rounded-pill bg-track shadow-track w-1 h-64 shrink-0");
const trackDefaultVerticalDisabledClasses = /* @__PURE__ */ cn(trackBaseClasses, "rounded-pill bg-disabled w-1 h-64 shrink-0");
const trackCellFaceClasses = "rounded-sm border-frame border-border shadow-frame overflow-hidden";
const trackCellHorizontalClasses = /* @__PURE__ */ cn(trackBaseClasses, trackCellFaceClasses, "focus-within:focus-ring bg-track typo-secondary h-control w-full min-w-0");
const trackCellHorizontalDisabledClasses = /* @__PURE__ */ cn(trackBaseClasses, trackCellFaceClasses, "bg-disabled text-disabled-foreground h-control w-full min-w-0");
const trackCellVerticalClasses = /* @__PURE__ */ cn(trackBaseClasses, trackCellFaceClasses, "focus-within:focus-ring bg-track typo-secondary w-control h-64 shrink-0");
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
  ({ disabled }: SlotState) => (disabled ? disabledClasses : normal);
const fillClassesByState = (normal: string, disabledClasses: string) =>
  ({ disabled }: SlotState) => (disabled ? disabledClasses : normal);
const thumbClassesByState = (normal: string, disabledClasses: string) =>
  ({ disabled }: SlotState) => (disabled ? disabledClasses : normal);

/* 面 = 根布局 + 槽位 + 骨架行为参数（labelPlacement）。皮肤不再在槽里猜 variant */
const sliderFaces: Record<
  SliderVariant,
  {
    labelPlacement: "inside" | "outside";
    root: (vertical: boolean) => string;
    slots: (args: SliderFaceArgs) => Record<string, string | ((state: SlotState) => string)>;
  }
> = {
  default: {
    labelPlacement: "outside",
    root: (vertical) =>
      /* @__PURE__ */ cn(
        "relative min-w-0 max-w-full",
        !vertical && "w-full max-w-80",
        vertical ? "flex flex-col-reverse items-center gap-3" : "flex items-center gap-3",
      ),
    slots: ({ vertical }) => ({
      label: textClassesByState(labelClasses, labelDisabledClasses),
      value: textClassesByState(valueClasses, valueDisabledClasses),
      bubble: "hidden",
      track: trackClassesByState(
        vertical ? trackDefaultVerticalClasses : trackDefaultHorizontalClasses,
        vertical ? trackDefaultVerticalDisabledClasses : trackDefaultHorizontalDisabledClasses,
      ),
      fill: fillClassesByState("absolute rounded-pill bg-primary", "absolute rounded-pill bg-disabled"),
      thumb: thumbClassesByState(defaultThumbClasses, defaultThumbDisabledClasses),
    }),
  },
  cell: {
    labelPlacement: "inside",
    root: (vertical) =>
      /* @__PURE__ */ cn(
        "relative min-w-0 max-w-full",
        vertical ? "flex w-fit min-w-0 max-w-full" : "flex w-full min-w-0 max-w-80",
      ),
    slots: ({ vertical, hideIndicator }) => ({
      label: cellLabelClasses,
      value: vertical ? cellValueVerticalClasses : cellValueHorizontalClasses,
      bubble: "hidden",
      track: trackClassesByState(
        vertical ? trackCellVerticalClasses : trackCellHorizontalClasses,
        vertical ? trackCellVerticalDisabledClasses : trackCellHorizontalDisabledClasses,
      ),
      fill: fillClassesByState("absolute bg-primary/15", "absolute bg-disabled"),
      thumb: thumbClassesByState(
        /* @__PURE__ */ cn(vertical ? cellThumbVerticalClasses : cellThumbHorizontalClasses, hideIndicator && hideIndicatorClasses),
        /* @__PURE__ */ cn(vertical ? cellThumbVerticalDisabledClasses : cellThumbHorizontalDisabledClasses, hideIndicator && hideIndicatorClasses),
      ),
    }),
  },
};

export function Slider({ orientation, className, classNames, disabled, hideIndicator = false, ...props }: SliderProps & { "data-variant"?: SliderVariant; hideIndicator?: boolean }) {
  const variant: SliderVariant = props["data-variant"] === "cell" ? "cell" : "default";
  const vertical = orientation === "vertical";
  const face = sliderFaces[variant];
  return (
    <SliderHeadless
      {...props}
      orientation={orientation}
      labelPlacement={face.labelPlacement}
      disabled={disabled}
      className={/* @__PURE__ */ cn(face.root(vertical), disabled && "cursor-not-allowed", className)}
      classNames={mergeStateSlots(face.slots({ vertical, hideIndicator }), classNames)}
    />
  );
}
