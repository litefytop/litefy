import { NumberField } from "@/ui/skins";

export default function Demo() {
  return <NumberField label="Quantity" labelPlacement="top" placeholder="0" min={0} max={999} />;
}