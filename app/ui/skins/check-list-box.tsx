import { CheckboxGroup as CheckboxGroupHeadless } from "../components/checkbox";
import type { CheckboxOptionConfig } from "../components/checkbox";
import { mergeSlots, cn } from "../utils/cn";import { checkboxClasses, checkboxPartClasses } from "./checkbox";
import { listBoxFrameClasses, listBoxViewportClasses } from "./listbox";

export interface CheckListBoxProps {
    options: CheckboxOptionConfig[];
    value?: string[];
    defaultValue?: string[];
    onChange?: (values: string[]) => void;
    disabled?: boolean;
    bare?: boolean;
    "aria-label"?: string;
    className?: string;
    classNames?: { viewport?: string };
}

const rowHoverClasses = "hover:bg-accent hover:text-accent-fg";

export function CheckListBox({ options, value, defaultValue, onChange, disabled, bare = false, className, classNames, ...props }: CheckListBoxProps) {
    /* 行横向内间距对齐 listBox 行档（用户定 2026-12-10）：px-3；
       框为直角，不再为圆角补偿间距，行距即内容与框边的呼吸感。 */
    const rowPadClasses = "px-3";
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
                        classNames: checkboxClasses(off, { label: off ? rowPadClasses : cn(rowPadClasses, rowHoverClasses) }),
                    };
                })}
                common={{ classNames: mergeSlots(checkboxPartClasses, { label: rowPadClasses }) }}
                value={value}
                defaultValue={defaultValue}
                onChange={onChange}
                disabled={disabled}
                classNames={{ root: "flex flex-col" }}
            />
        </div>
    );
}
