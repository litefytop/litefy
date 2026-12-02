import { CardSelectGroup } from "@/ui/skins";

export default function Demo() {
  return (
    <CardSelectGroup
      mode="multiple"
      label="Notification channels"
      defaultValue={["email"]}
      options={[
        {
          label: "Email",
          description: "Order confirmations and receipts",
          value: "email",
        },
        {
          label: "Push",
          description: "Real-time alerts on your devices",
          value: "push",
        },
        {
          label: "SMS",
          description: "Security codes and urgent notices",
          value: "sms",
        },
      ]}
    />
  );
}
