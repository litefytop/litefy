import { RadioGroup } from "@/ui/skins";

export default function Demo() {
  return (
    <RadioGroup
      size="compact"
      name="compact-group-example"
      label="Choose one"
      options={[
        { label: "Option 1", value: "compact1" },
        { label: "Option 2", value: "compact2" },
        { label: "Option 3", value: "compact3" },
      ]}
    />
  );
}
