import { Password } from "@/ui/skins";

export default function Demo() {
  return (
    <Password
      label="Password"
      defaultValue="1234"
      invalid
      error="Use at least 8 characters"
    />
  );
}