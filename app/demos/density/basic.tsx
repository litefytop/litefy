import { Button, Input, SegmentGroup } from "@/ui/skins";

const options = [
  { label: "All", value: "all" },
  { label: "Open", value: "open" },
  { label: "Done", value: "done" },
];

export default function Demo() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-wrap items-start justify-center gap-4">
      <div className="card bg-card text-card-fg flex w-80 flex-col gap-3 p-4">
        <p className="text-sm font-label tracking-label case-label">Standard</p>
        <Input label="Keyword" labelPlacement="top" placeholder="Search..." />
        <div className="flex items-center justify-between gap-2">
          <SegmentGroup aria-label="Filter" defaultValue="all" options={options} />
          <Button data-variant="outline">Reset</Button>
        </div>
      </div>
      <div className="card density-compact bg-card text-card-fg flex w-80 flex-col gap-3 p-4">
        <p className="text-sm font-label tracking-label case-label">Compact</p>
        <Input label="Keyword" labelPlacement="top" placeholder="Search..." />
        <div className="flex items-center justify-between gap-2">
          <SegmentGroup aria-label="Filter" defaultValue="all" options={options} />
          <Button data-variant="outline">Reset</Button>
        </div>
      </div>
    </div>
  );
}