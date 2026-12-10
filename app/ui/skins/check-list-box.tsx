import { CheckboxGroup as CheckboxGroupHeadless } from "../components/checkbox";
import type { CheckboxOptionConfig } from "../components/checkbox";
import { mergeSlots, cn } from "../utils/cn";import { checkboxClasses, checkboxCompactPartClasses, checkboxPartClasses, type CheckboxSize } from "./checkbox";
import { listBoxFrameClasses, listBoxViewportClasses } from "./listbox";

export interface CheckListBoxProps {
    options: CheckboxOptionConfig[];
    value?: string[];
    defaultValue?: string[];
    onChange?: (values: string[]) => void;
    disabled?: boolean;
    bare?: boolean;
    size?: CheckboxSize;
    "aria-label"?: string;
    className?: string;
    classNames?: { viewport?: string };
}

const rowHoverClasses = "hover:bg-accent hover:text-accent-foreground";

export function CheckListBox({ options, value, defaultValue, onChange, disabled, bare = false, size = "regular", className, classNames, ...props }: CheckListBoxProps) {
    const compact = size === "compact";
    /* 行横向内间距对齐 listBox 行档（用户定 2026-12-10）：regular px-3、compact px-2；
       框为直角，不再为圆角补偿间距，行距即内容与框边的呼吸感。 */
    const rowPadClasses = compact ? "px-2" : "px-3";
    return (
        <div
            className={
                [
                    listBoxViewportClasses,
                    bare ? undefined : listBoxFrameClasses,
                    "max-w-[20rem]",
                    classNames?.viewport,
                    className,
                ].filter(Boolean).join(" ") || undefined
            }
        >
            <CheckboxGroupHeadless
                {...props}
                options={options.map((option) => {
                    const off = disabled || option.disabled;
                    return {
                        ...option,
                        classNames: checkboxClasses(off, { label: off ? rowPadClasses : cn(rowPadClasses, rowHoverClasses) }, size),
                    };
                })}
                common={{ classNames: mergeSlots(compact ? checkboxCompactPartClasses : checkboxPartClasses, { label: rowPadClasses }) }}
                value={value}
                defaultValue={defaultValue}
                onChange={onChange}
                disabled={disabled}
                classNames={{ root: "flex flex-col" }}
            />
        </div>
    );
}
