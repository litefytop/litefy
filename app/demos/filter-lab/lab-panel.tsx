"use client";

import { Check } from "@/ui/components/icons";

/* 候选方案共用的面板外观：紧凑（28px 行高、30px 字段）、无圆角、不套 44×44 命中区。
   高度与圆角靠局部令牌下发（height-control / height-field），不改库内皮肤默认。 */

export const panelClass =
  "rounded-none p-0 text-sm [--height-control:1.75rem] [--height-field:1.75rem]";

export const panelFieldClass = "rounded-none text-sm";

export const panelSectionClass = "border-b-hair border-border p-2";

export const panelListClass = "flex max-h-52 flex-col overflow-y-auto p-1";

export const panelEmptyClass = "px-2 py-1.5 text-sm text-muted-foreground";

export const panelFooterClass = "flex items-center justify-between gap-2 border-t-hair border-border p-2";

/* 值列表一行：checklist 口径——只用一个尾部勾表示选中，不带复选框框体 */
export function CheckRow({ text, checked, onToggle }: {
  text: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      role="checkbox"
      aria-checked={checked}
      aria-label={text}
      tabIndex={0}
      className="flex h-7 w-full min-w-0 cursor-pointer select-none items-center gap-x-2 rounded-none px-2 text-foreground hover:bg-accent focus-visible:focus-ring"
      onClick={onToggle}
      onKeyDown={(event) => {
        if (event.key !== " " && event.key !== "Enter")
          return;
        event.preventDefault();
        onToggle();
      }}
    >
      <span className="min-w-0 flex-1 truncate text-left">{text}</span>
      {checked ? <Check aria-hidden className="size-3.5 shrink-0" /> : null}
    </div>
  );
}
