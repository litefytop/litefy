import { RadioCardGroup } from "@/ui/skins";

export default function Demo() {
  return (
    <RadioCardGroup
      name="shipping-disabled"
      label="Shipping method"
      defaultValue="express"
      disabled
      options={[
        {
          label: "Standard",
          description: "Arrives in 3-5 business days",
          value: "standard",
        },
        {
          label: "Express",
          description: "Arrives in 1-2 business days",
          value: "express",
        },
        {
          label: "Overnight",
          description: "Arrives the next business day",
          value: "overnight",
        },
      ]}
    />
  );
}
