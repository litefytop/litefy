import { MultiCombobox } from "@/ui/skins";

const NAMES = [
  "Ada Lovelace",
  "Grace Hopper",
  "Edsger Dijkstra",
  "Linus Torvalds",
  "Barbara Liskov",
  "Hedy Lamarr",
];

export default function Demo() {
  return (
    <div className="flex w-full items-center justify-center">
      <div className="w-64">
        <MultiCombobox defaultValue={["Ada Lovelace", "Grace Hopper"]} options={NAMES} placeholder="Search people..." />
      </div>
    </div>
  );
}
