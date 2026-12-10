import { Tabs } from "@/ui/skins";

const options = [
  { value: "overview", label: "Overview", content: "Overview content" },
  { value: "analytics", label: "Analytics", content: "Analytics content" },
  { value: "settings", label: "Settings", content: "Settings content" },
];

export default function Demo() {
  return (
    <Tabs
      orientation="vertical"
      options={options}
      defaultValue="overview"
      className="mx-auto max-w-md"
      classNames={{ list: "shrink-0" }}
    />
  );
}
