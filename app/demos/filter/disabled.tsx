"use client";

import { Filter } from "@/ui/skins";

export default function Demo() {
  return (
    <Filter
      disabled
      fields={[
        { name: "title", label: "Task", type: "text" },
        {
          name: "status",
          label: "Status",
          type: "enum",
          options: [
            { label: "Todo", value: "todo" },
            { label: "Doing", value: "doing" },
            { label: "Done", value: "done" },
          ],
        },
      ]}
    />
  );
}
