import { Textarea } from "@/ui/skins";

export default function Demo() {
  return (
    <Textarea
      label="Message"
      defaultValue="Hi"
      invalid
      error="Message must be at least 20 characters"
    />
  );
}