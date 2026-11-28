import { CheckboxCard } from "@/ui/skins";

export default function Demo() {
  return (
    <CheckboxCard
      label="Email notifications"
      description="Receive updates about your account activity"
      defaultChecked
      disabled
    />
  );
}
