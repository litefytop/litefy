"use client";
import { type CascaderNode } from "@/ui";
import { Cascader } from "@/ui/skins";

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
  return (
    <Cascader
      tree={tree}
      label="Location"
      invalid
      error="Select a location"
    />
  );
}