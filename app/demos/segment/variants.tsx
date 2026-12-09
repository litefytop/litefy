import { SegmentGroup } from "@/ui/skins";

const options = [
  { label: "List", value: "list" },
  { label: "Grid", value: "grid" },
  { label: "Table", value: "table" },
];

export default function Demo() {
  return <SegmentGroup variant="borderless" defaultValue="table" options={options} />;
}
