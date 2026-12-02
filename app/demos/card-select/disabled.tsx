import { CardSelect } from "@/ui/skins";

export default function Demo() {
  return (
    <CardSelect
      label="Email notifications"
      description="Receive updates about your account activity"
      defaultChecked
      disabled
    />
  );
}
