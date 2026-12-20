import { SegmentGroup } from "@/ui/skins";

const options = [
  { label: "All", value: "all" },
  { label: "In progress", value: "active" },
  { label: "Completed", value: "done" },
];

export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="self-start text-sm font-label tracking-label case-label">Status</span>
      <SegmentGroup aria-label="Status" defaultValue="active" options={options} />
    </div>
  );
}