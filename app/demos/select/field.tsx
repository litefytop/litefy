import { Select } from "@/ui/skins";

const options = [
  { label: "React", value: "react" },
  { label: "Vue", value: "vue" },
  { label: "Svelte", value: "svelte" },
];

export default function Demo() {
  return (
    <Select
      label="Framework"
      defaultValue="react"
      options={options}
      placeholder="Select a framework"
    />
  );
}
