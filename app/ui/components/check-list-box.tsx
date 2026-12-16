import { CheckboxGroup } from "./checkbox";
import type { CheckboxGroupProps, CheckboxOptionConfig, CheckboxOptionGroup } from "./checkbox";

export type CheckListBoxOptionConfig = CheckboxOptionConfig;
export type CheckListBoxOptionGroup = CheckboxOptionGroup;
export type CheckListBoxProps = CheckboxGroupProps;

export function CheckListBox(props: CheckListBoxProps) {
    return <CheckboxGroup {...props} />;
}