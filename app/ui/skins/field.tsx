import { Field as FieldHeadless } from "../components/field";
import type { FieldProps } from "../components/field";
import { cn, mergeSlots } from "../utils/cn";

// 字段框形态（字段控件装配 headless Field，fieldset 式外壳；group 胶囊形态见 ./group）
export const fieldBaseClasses =
  "relative flex min-h-control w-full min-w-0 max-w-[20rem] items-center motion-frame";

/* 帧基串：描边 + 透明面，焦点环另挂两条车道（见下方 fieldClasses / fieldKeyboardClasses） */
export const fieldFrameBaseClasses = /* @__PURE__ */ cn(
  fieldBaseClasses,
  "rounded-md border-frame border-border borderless:border-0 text-foreground shadow-none",
);

/* 焦点环车道（用户定 2026-12-11）：输入类件走这条——指针聚焦也出环，输入框点击即聚焦，
   环是唯一的聚焦提示，不能省。 */
export const fieldClasses = /* @__PURE__ */ cn(
  fieldFrameBaseClasses,
  "focus-within:focus-ring field-invalid group cursor-text",
);

/* 触发类件的键盘车道：只认键盘聚焦出环（与 checkbox / radio / switch / card-select 同车道），
   鼠标点开不出环；破坏性环同车道自答——field-invalid 的破坏性环钉在 :focus-within，
   指针聚焦也会红，这条车道不吃它。 */
export const fieldKeyboardClasses = /* @__PURE__ */ cn(
  fieldFrameBaseClasses,
  "has-[:focus-visible]:focus-ring group cursor-text",
  "data-[invalid=true]:border-destructive-independent data-[invalid=true]:has-[:focus-visible]:focus-ring-destructive",
);

export const fieldDisabledClasses = /* @__PURE__ */ cn(
  fieldBaseClasses,
  "rounded-md border-frame border-border borderless:border-0 shadow-none ",
  "cursor-not-allowed select-none text-disabled-foreground group",
);

export type FieldRingLane = "focus-within" | "keyboard";

export const fieldClassesByState = (disabled?: boolean, ring: FieldRingLane = "focus-within") =>
  disabled ? fieldDisabledClasses : ring === "keyboard" ? fieldKeyboardClasses : fieldClasses;

export const fieldFrameClasses = "rounded-md border-frame border-border borderless:border-0";

/* 紧凑档几何：就地重答高度两枚与方控宽度三枚令牌，数值来自方案 `--height-compact`（28px）。
   读者不止高度——附件盒 min 宽、触发钮 pe 补偿、方形图标控的宽/尺寸都吃同一族令牌，
   重答一次全 subtree 跟随（input / select / pagination / data-table-filter 先例） */
export const compactHeightClasses =
  "[--height-control:var(--height-compact)] [--height-field:var(--height-compact)] " +
  "[--width-control:var(--height-compact)] [--size-control:var(--height-compact)] [--min-width-control:var(--height-compact)]";

export const fieldAddonClasses =
  "inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] -my-px shrink-0 items-center justify-center px-3";

export const fieldTrailingClasses =
  "inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] -my-px shrink-0 items-center justify-center overflow-hidden px-3";

export const fieldInputLayoutClasses =
  "min-w-0 grow basis-0 self-stretch border-0 px-3 font-field placeholder:font-field " +
  "focus:outline-hidden";

export const fieldInputClasses = /* @__PURE__ */ cn(
  fieldInputLayoutClasses,
  "placeholder:text-inherit",
);

export const fieldInputDisabledClasses = /* @__PURE__ */ cn(
  fieldInputLayoutClasses,
  "pointer-events-none placeholder:text-inherit",
);

export const fieldContentClasses = "flex min-w-0 grow basis-0 self-stretch";

/* suffix 槽覆层车道（壳三槽归 field，用户定 2026-12-14）：Select / NativeSelect 箭头覆层盒，
   绝对定位贴 end 缘不吃 -my-px；compact 档随 28px 壳缩为 min-w-7 */
export const fieldSuffixOverlayClasses =
  "pointer-events-none absolute inset-y-0 end-0 inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] items-center justify-center overflow-hidden px-3";
export const fieldSuffixOverlayCompactClasses =
  "pointer-events-none absolute inset-y-0 end-0 inline-flex min-w-7 items-center justify-center overflow-hidden px-2";

export const fieldPartClasses = {
  root: fieldClasses,
  prefix: fieldAddonClasses,
  suffix: fieldTrailingClasses,
};

// 浮动标签（MUI outlined 式：浮起后垂直居中嵌进上边线，bg 遮出 notch；label 44px 框内下行时与输入文字同行；
// 值区 padding 恒定——文字全程钉在同一位置，浮起的只有标签，杜绝聚焦瞬间 padding 突变的抖动）
export const fieldFloatingLabelClasses =
  "absolute start-3 top-0 z-10 origin-left text-sm leading-5 " +
  "translate-y-3 transition-[translate,scale,padding] duration-sm ease-frame " +
  "group-data-[float=up]:-translate-y-2.5 group-data-[float=up]:scale-75 " +
  "group-data-[float=up]:bg-background group-data-[float=up]:px-1.5";

export const fieldChromeClasses = {
  root: "w-full min-w-0 max-w-[20rem] [&>*+*]:mt-1",
  control: "min-w-0 flex-1 [&>*+*]:mt-1",
  label: "block ps-2 select-none text-sm control-label",
  required: "text-destructive-independent",
  description: "block h-5 ps-2 text-sm leading-body font-field text-foreground",
  error:
    "pointer-events-none absolute inset-0 z-10 flex items-center overflow-hidden px-control-x rounded-md border-frame border-destructive-independent " +
    "bg-background text-sm leading-5 font-field text-destructive-independent truncate transition-opacity duration-sm opacity-0 data-[error=true]:opacity-100",
};

// 独立可用的字段框：直接包住值区（filled 由消费方维护时用受控字段控件更省心）
export function Field({ className, classNames, disabled, label, ...props }: FieldProps) {
  return (
    <FieldHeadless
      {...props}
      label={label}
      disabled={disabled}
      className={/* @__PURE__ */ cn(fieldClassesByState(disabled), className)}
      classNames={mergeSlots(
        label !== null && label !== undefined
          ? {
              label: /* @__PURE__ */ cn(
                "block select-none text-sm control-label",
                fieldFloatingLabelClasses,
                disabled && "text-disabled-foreground",
              ),
            }
          : {},
        classNames,
      )}
    />
  );
}
