"use client";

import { useRef } from "react";
import { type CascaderNode } from "@/ui";
import { Cascader, FormField } from "@/ui/skins";

const tree: CascaderNode[] = [
  {
    value: "california",
    label: "California",
    children: [
      { value: "los-angeles", label: "Los Angeles" },
      { value: "san-francisco", label: "San Francisco" },
    ],
  },
  {
    value: "new-york",
    label: "New York",
    children: [{ value: "new-york-city", label: "New York City" }],
  },
];

export default function CascaderErrorDemo() {
  const rootRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={rootRef} className="mx-auto w-full max-w-[20rem]">
      <FormField
        name="location"
        validate={(value) => {
          if (value !== "san-francisco") return null;
          setTimeout(() => rootRef.current?.querySelector<HTMLButtonElement>("button:focus")?.blur(), 0);
          return "San Francisco isn't available";
        }}
        validateTrigger="change"
      >
        {(field) => (
          <Cascader
            tree={tree}
            label="Location"
            description="Invalid when San Francisco is selected"
            name="location"
            {...field}
          />
        )}
      </FormField>
    </div>
  );
}