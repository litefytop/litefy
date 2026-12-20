import { Button, Input } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="card density-compact bg-card text-card-fg mx-auto flex w-full max-w-96 flex-col gap-3 p-4">
      <p className="text-sm font-label tracking-label case-label">Compact panel</p>
      <div className="flex items-end gap-2">
        <Input label="Keyword" labelPlacement="top" placeholder="Search..." />
        <Button data-variant="outline">Reset</Button>
      </div>
      <div className="density-regular flex flex-col gap-3 rounded-md border-hair border-border p-3">
        <p className="text-sm font-label tracking-label case-label">Standard block</p>
        <Input label="Name" labelPlacement="top" placeholder="Jane Doe" />
      </div>
    </div>
  );
}