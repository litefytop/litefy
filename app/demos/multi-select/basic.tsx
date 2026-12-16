"use client";

import { MultiSelect, type MultiSelectOption } from "@/ui/skins";

const options: MultiSelectOption[] = [
  { label: "Apple", value: "apple", group: "Fruits" },
  { label: "Banana", value: "banana", group: "Fruits" },
  { label: "Cherry", value: "cherry", group: "Fruits" },
  { label: "Grape", value: "grape", group: "Fruits" },
  { label: "Lemon", value: "lemon", group: "Fruits" },
  { label: "Mango", value: "mango", group: "Fruits" },
  { label: "Orange", value: "orange", group: "Fruits" },
  { label: "Peach", value: "peach", group: "Fruits" },
  { label: "Pear", value: "pear", group: "Fruits" },
  { label: "Strawberry", value: "strawberry", group: "Fruits" },
  { label: "Carrot", value: "carrot", group: "Vegetables" },
  { label: "Potato", value: "potato", group: "Vegetables" },
  { label: "Tomato", value: "tomato", group: "Vegetables" },
  { label: "Broccoli", value: "broccoli", group: "Vegetables" },
  { label: "Spinach", value: "spinach", group: "Vegetables" },
  { label: "Onion", value: "onion", group: "Vegetables" },
  { label: "Pepper", value: "pepper", group: "Vegetables" },
  { label: "Cucumber", value: "cucumber", group: "Vegetables" },
  { label: "Pumpkin", value: "pumpkin", group: "Vegetables" },
  { label: "Eggplant", value: "eggplant", group: "Vegetables" },
];

export default function MultiSelectBasicDemo() {
  return (
    <MultiSelect
      options={options}
      label="Categories"
    />
  );
}