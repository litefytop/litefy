import { CardSelectGroup } from "@/ui/skins";

const options = [
  {
    label: "Standard",
    description: "Arrives in 3-5 business days",
    value: "standard",
  },
  {
    label: "Express",
    description: "Arrives in 1-2 business days",
    value: "express",
  },
  {
    label: "Overnight",
    description: "Arrives the next business day",
    value: "overnight",
  },
];

export default function Demo() {
  return (
    <CardSelectGroup
      label="Without indicator"
      defaultValue="express"
      indicator={false}
      options={options}
    />
  );
}
