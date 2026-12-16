import { CheckListBox as CheckListBoxSkeleton } from "../components/check-list-box";
import type { CheckListBoxProps } from "../components/check-list-box";
import { CheckIcon } from "../icons/icon-check";
import { cn } from "../utils/cn";
import { checkboxDisabledPartClasses, checkboxPartClasses } from "./checkbox";
import { listBoxClasses, listBoxItemDisabledClasses, listBoxPanelRowClasses, listBoxViewportClasses, listBoxWidthClasses } from "./listbox";

export type { CheckListBoxOptionConfig, CheckListBoxOptionGroup, CheckListBoxProps } from "../components/check-list-box";

export function CheckListBox({ options, value, defaultValue, onChange, disabled, bare = false, "aria-label": ariaLabel, className, classNames, ...props }: CheckListBoxProps & { bare?: boolean; classNames?: { viewport?: string } }) {
    const viewportBase = bare ? listBoxViewportClasses : listBoxClasses.viewport;
    return (<CheckListBoxSkeleton
      {...props}
      options={options}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      disabled={disabled}
      aria-label={ariaLabel}
      renderItem={(option) => {
          const off = disabled || option.disabled;
          return (<span className="flex min-h-control min-w-0 items-center gap-x-4">
        <span aria-hidden="true" className={cn("shrink-0", off ? checkboxDisabledPartClasses.indicator : cn(checkboxPartClasses.indicator, "group-data-[selected]/check:bg-primary group-data-[selected]/check:text-primary-fg"))}>
          <CheckIcon className="size-3 stroke-3 opacity-0 transition-opacity duration-sm ease-frame group-data-[selected]/check:opacity-100"/>
        </span>
        <span className={cn("min-w-0 flex-1 truncate", off && "text-disabled-fg")}>{option.label}</span>
      </span>);
      }}
      className={cn(viewportBase, listBoxWidthClasses.sm, "focus-visible:focus-ring outline-none", className, classNames?.viewport)}
      classNames={{
          item: ({ disabled: rowDisabled }) => rowDisabled ? listBoxItemDisabledClasses : cn(listBoxPanelRowClasses, "group/check"),
      }}
    />);
}
