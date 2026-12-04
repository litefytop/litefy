"use client";

import * as React from "react";
import { AnimatedContent, Button } from "@/ui/skins";

const DIRECTIONS = ["up", "down", "left", "right"] as const;

export default function Demo() {
  const [round, setRound] = React.useState(0);
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="grid grid-cols-2 gap-4">
        {DIRECTIONS.map((direction) => (
          <AnimatedContent
            key={`${direction}-${round}`}
            direction={direction}
            distance={32}
            className="flex h-16 w-32 items-center justify-center rounded-lg border bg-muted text-muted-foreground text-sm font-medium"
          >
            {direction}
          </AnimatedContent>
        ))}
      </div>
      <Button data-variant="outline" onClick={() => setRound(round + 1)}>
        Replay
      </Button>
    </div>
  );
}
