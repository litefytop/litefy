import { Bold, Italic, Underline } from "@/components/icons";
import { ToggleGroup } from "@/ui/skins";

const options = [
  { label: <Bold />, value: "bold", attrs: { "aria-label": "Bold" } },
  { label: <Italic />, value: "italic", attrs: { "aria-label": "Italic" } },
  { label: <Underline />, value: "underline", attrs: { "aria-label": "Underline" } },
];

export default function Demo() {
  return <ToggleGroup variant="borderless" defaultValue={["bold"]} options={options} />;
}
