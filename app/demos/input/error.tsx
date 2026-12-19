import { Input } from "@/ui/skins";

export default function Demo() {
  return (
    <Input
      label="Email"
      defaultValue="jane@"
      invalid
      error="Enter a valid email address"
    />
  );
}