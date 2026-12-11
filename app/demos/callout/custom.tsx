import { Sparkles } from "@/components/icons";
import { Callout } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="mx-auto flex w-full flex-col items-center gap-3">
      <Callout label="Heads up" iconNode={<Sparkles />}>
        The type icon and title are slots you can replace.
      </Callout>
    </div>
  );
}
