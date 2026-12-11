"use client";

import { Button } from "@/ui/skins";

export default function Demo() {
  return (
    <div role="group" aria-label="时间范围" className="capsules mx-auto">
      <Button data-variant="outline">Day</Button>
      <Button data-variant="outline">Week</Button>
      <Button data-variant="outline">Month</Button>
    </div>
  );
}
