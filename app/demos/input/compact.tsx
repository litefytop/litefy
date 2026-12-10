import { Button, Input } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Input size="compact" type="search" placeholder="Filter tasks..." className="w-48" />
      <Button size="compact" data-variant="outline">
        Columns
      </Button>
    </div>
  );
}
