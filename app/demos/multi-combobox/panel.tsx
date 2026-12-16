import { useState } from "react";
import {
  MultiComboboxChevron,
  MultiComboboxHints,
  MultiComboboxList,
  MultiComboboxRoot,
  MultiComboboxSearch,
  MultiComboboxSelected,
  MultiComboboxSummary,
  Popover,
  useMultiCombobox,
} from "@/ui";
import { multiComboboxClassNames } from "@/ui/skins";

const NAMES = [
  "Ada Lovelace",
  "Grace Hopper",
  "Edsger Dijkstra",
  "Linus Torvalds",
  "Barbara Liskov",
  "Hedy Lamarr",
];

export default function Demo() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<string[]>([]);
  const multi = useMultiCombobox({ value: draft, onValueChange: setDraft, options: NAMES });
  return (
    <div className="flex w-full items-center justify-center">
      <Popover
        open={open}
        onOpenChange={setOpen}
        alignX="center"
        classNames={{ trigger: multiComboboxClassNames.trigger, content: multiComboboxClassNames.popover }}
        trigger={
          <>
            <MultiComboboxSummary classNames={multiComboboxClassNames} values={draft} />
            <MultiComboboxChevron classNames={multiComboboxClassNames} />
          </>
        }
      >
        <MultiComboboxRoot classNames={multiComboboxClassNames}>
          <MultiComboboxSearch
            classNames={multiComboboxClassNames}
            keyword={multi.keyword}
            onKeywordChange={multi.setKeyword}
            onKeyDown={multi.handleKeyDown}
            onFocus={multi.loadFirstPage}
            listId={multi.listId}
            highlightIndex={multi.highlightIndex}
          />
          <MultiComboboxList
            classNames={multiComboboxClassNames}
            id={multi.listId}
            items={multi.candidates}
            highlightIndex={multi.highlightIndex}
            onHighlightChange={multi.setHighlightIndex}
            onSelect={multi.add}
          />
          <MultiComboboxHints classNames={multiComboboxClassNames} />
          <MultiComboboxSelected
            classNames={multiComboboxClassNames}
            values={draft}
            onClear={multi.clear}
            onRemove={multi.remove}
          />
        </MultiComboboxRoot>
      </Popover>
    </div>
  );
}
