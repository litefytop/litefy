"use client";

import { Disclosure } from "@/ui/skins";

const itemClasses =
  "rounded-none border-0 shadow-none not-last:border-b-hair not-last:border-border";

export default function Demo() {
  return (
    <div className="flex w-full flex-col items-center overflow-hidden rounded-md border-frame border-border shadow-surface">
      {/* Elements sharing the same name form an exclusive group: opening one
          closes the others, handled entirely by the browser (Chrome 126+,
          Safari 17.2+, Firefox 130+; older browsers keep independent panels). */}
      <Disclosure variant="native" name="faq" label="What does the name prop do?" className={itemClasses}>
        Giving several native disclosures the same name puts them in one exclusive group. No
        JavaScript is involved — the browser closes the siblings for you.
      </Disclosure>
      <Disclosure variant="native" name="faq" label="Does it need controlled state?" className={itemClasses}>
        No. The open state lives in the DOM; subscribe through the native onToggle event when you
        need to react to changes.
      </Disclosure>
      <Disclosure variant="native" name="faq" label="Does it animate?" className={itemClasses}>
        No. The native variant toggles instantly; pick the default variant for animated, fully
        controlled panels.
      </Disclosure>
    </div>
  );
}
