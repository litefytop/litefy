import { Tabs } from "@/ui/skins";

const options = [
  { value: "overview", label: "Overview", content: "Overview content" },
  { value: "analytics", label: "Analytics", content: "Analytics content" },
  { value: "settings", label: "Settings", content: "Settings content" },
];

export default function Demo() {
  return (
    <div className="grid w-full grid-cols-2 items-start justify-items-center gap-4 *:min-w-0">
      <Tabs options={options} defaultValue="overview" />
      <Tabs orientation="vertical" options={options} defaultValue="overview" />
    </div>
  );
}
