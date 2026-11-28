import { CardTable as CardTableHeadless } from "@/ui";
import type { CardTableProps } from "@/ui";
import { cn, mergeSlots } from "../utils/cn";
import { cardClasses } from "./card";

const itemClasses = cn(cardClasses, "flex flex-col gap-3 p-4");

const titleClasses = "block text-sm leading-5 control-label";

const bodyClasses = "flex flex-col";

const fieldClasses = "flex items-baseline justify-between gap-x-3 py-1 not-last:border-b-hair";

const fieldLabelClasses = "shrink-0 text-xs leading-4";

const fieldValueClasses = "min-w-0 break-words text-right text-sm leading-5";

const emptyClasses = "py-6 text-center text-foreground";

const rootClass =
  "w-full min-w-0 flex flex-col gap-5";

export const cardTablePartClasses = {
  item: itemClasses,
  title: titleClasses,
  body: bodyClasses,
  field: fieldClasses,
  fieldLabel: fieldLabelClasses,
  fieldValue: fieldValueClasses,
  empty: emptyClasses,
};

export function CardTable<T extends object>({ className, classNames, ...props }: CardTableProps<T>) {
  return (
    <CardTableHeadless
      {...props}
      className={cn(rootClass, className)}
      classNames={mergeSlots(cardTablePartClasses, classNames)}
    />
  );
}
