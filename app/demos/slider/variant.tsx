import { Slider } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="grid w-full grid-cols-2 items-center justify-items-center gap-4 *:min-w-0">
      <Slider defaultValue={50} label="Volume" />
      <Slider data-variant="cell" defaultValue={40} label="Volume" className="w-64" />
    </div>
  );
}
