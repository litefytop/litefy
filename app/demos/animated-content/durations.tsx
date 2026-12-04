"use client";

import * as React from "react";
import { AnimatedContent, Button } from "@/ui/skins";

const DURATIONS = ["sm", "md", "lg"] as const;

export default function Demo() {
  const [round, setRound] = React.useState(0);
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-wrap items-center justify-center gap-4">
        {DURATIONS.map((duration) => (
          <AnimatedContent
            key={`${duration}-${round}`}
            duration={duration}
            distance={32}
            className="flex h-12 w-24 items-center justify-center rounded-md border bg-muted text-muted-foreground text-xs font-medium"
          >
            {duration}
          </AnimatedContent>
        ))}
      </div>
      <Button data-variant="outline" onClick={() => setRound(round + 1)}>
        Replay
      </Button>
    </div>
  );
}
