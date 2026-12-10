import { Tabs } from "@/ui/skins";

const options = [
  { value: "overview", label: "Overview", content: "Overview content" },
  { value: "analytics", label: "Analytics", content: "Analytics content" },
  { value: "reports", label: "Reports", content: "Reports content" },
  { value: "settings", label: "Settings", content: "Settings content" },
];

export default function Demo() {
  return <Tabs variant="browser" options={options} defaultValue="overview" />;
}
