import { Input } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <Input label="Email" placeholder="you@example.com" />
      <Input labelLayout="horizontal" label="Email" placeholder="you@example.com" />
      <Input labelLayout="cell" label="Email" placeholder="you@example.com" />
    </div>
  );
}
