import { Mail } from "@/components/icons";
import { Input } from "@/ui/skins";

export default function Demo() {
  return <Input type="email" placeholder="Enter email" leading={<Mail className="size-4" />} />;
}
