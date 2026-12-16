"use client";

import { useState } from "react";
import { Select } from "@/ui/skins";

const options = [
  {
    group: "Frontend",
    options: [
      { label: "React", value: "react" },
      { label: "Vue", value: "vue" },
      { label: "Angular", value: "angular" },
      { label: "Svelte", value: "svelte" },
      { label: "Solid", value: "solid" },
      { label: "Next.js", value: "next" },
      { label: "Nuxt", value: "nuxt" },
      { label: "Astro", value: "astro" },
    ],
  },
  {
    group: "Backend",
    options: [
      { label: "Node.js", value: "node" },
      { label: "Python", value: "python" },
      { label: "Go", value: "go" },
      { label: "Rust", value: "rust" },
      { label: "Java", value: "java" },
      { label: "Ruby", value: "ruby" },
      { label: "PHP", value: "php" },
      { label: "Elixir", value: "elixir" },
    ],
  },
];

export default function SelectBasicDemo() {
  const [selectedValue, setSelectedValue] = useState<string>("");
  return (
    <Select
      value={selectedValue}
      onValueChange={setSelectedValue}
      options={options}
      label="Technology"
    />
  );
}