"use client";

import { CheckListBox } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="flex w-full flex-col items-center">
      <CheckListBox
        aria-label="Task status"
        disabled
        options={[
          { label: "Todo", value: "todo" },
          { label: "Doing", value: "doing" },
          { label: "Done", value: "done" },
        ]}
        defaultValue={["doing"]}
      />
    </div>
  );
}
