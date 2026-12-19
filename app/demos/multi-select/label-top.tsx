import { MultiSelect, type MultiSelectOption } from "@/ui/skins";

const options: MultiSelectOption[] = [
  { label: "Apple", value: "apple", group: "Fruits" },
  { label: "Banana", value: "banana", group: "Fruits" },
  { label: "Carrot", value: "carrot", group: "Vegetables" },
  { label: "Potato", value: "potato", group: "Vegetables" },
];

export default function Demo() {
  return (
    <MultiSelect
      label="Categories"
      labelPlacement="top"
      defaultValue={["apple", "banana"]}
      options={options}
    />
  );
}