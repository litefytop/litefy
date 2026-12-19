import { Button, ConversationItem } from "@/ui/skins";
import { MoreHorizontalIcon } from "@/ui/icons/icon-more-horizontal";

export default function Demo() {
  return (
    <ul className="mx-auto flex w-full max-w-sm flex-col">
      <ConversationItem
        title="Untitled conversation"
        time="Jul 15"
        description="Sure — I can open a PR that switches the landing page to the new grid."
        disabled
        action={
          <Button
            data-variant="text"
            disabled
            aria-label="More actions for Untitled conversation"
            icon={<MoreHorizontalIcon aria-hidden />}
          />
        }
      />
    </ul>
  );
}