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
      options={options}
      invalid
      error="Choose a framework to continue"
    />
  );
}