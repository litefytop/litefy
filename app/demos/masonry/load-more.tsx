"use client";

import * as React from "react";
import { Masonry } from "@/ui";
import { useLoadMore } from "@/ui";
import { Image } from "@/ui/skins";

const pool = [
  { seed: "valley", w: 600, h: 800 },
  { seed: "harbor", w: 600, h: 450 },
  { seed: "aurora", w: 600, h: 600 },
  { seed: "cliff", w: 600, h: 900 },
  { seed: "dune", w: 600, h: 400 },
  { seed: "fjord", w: 600, h: 750 },
  { seed: "prairie", w: 600, h: 500 },
  { seed: "reef", w: 600, h: 880 },
  { seed: "tundra", w: 600, h: 480 },
  { seed: "glacier", w: 600, h: 650 },
  { seed: "ember", w: 600, h: 820 },
  { seed: "oasis", w: 600, h: 560 },
  { seed: "grove", w: 600, h: 700 },
  { seed: "mist", w: 600, h: 430 },
  { seed: "delta", w: 600, h: 900 },
];

export default function Demo() {
  const scrollRootRef = React.useRef<HTMLElement | null>(null);
  const { visibleCount, sentinelRef } = useLoadMore({ total: pool.length, pageSize: 3, initialCount: 6, root: scrollRootRef });
  const setSentinel = React.useCallback(
    (el: HTMLElement | null) => {
      if (!el) return;
      let parent = el.parentElement;
      while (parent) {
        const { overflowY } = getComputedStyle(parent);
        if ((overflowY === "auto" || overflowY === "scroll") && parent.scrollHeight > parent.clientHeight) {
          scrollRootRef.current = parent;
          break;
        }
        parent = parent.parentElement;
      }
      sentinelRef(el);
    },
    [sentinelRef]
  );
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <Masonry
        items={pool.slice(0, visibleCount)}
        columns={{ base: 2, md: 3 }}
        getKey={(photo) => photo.seed}
        renderItem={(photo) => (
          <Image
            className="w-full"
            style={{ aspectRatio: `${photo.w} / ${photo.h}` }}
            src={`https://picsum.photos/seed/${photo.seed}/${photo.w}/${photo.h}`}
            alt={`Photo of ${photo.seed}`}
            loadingNode={
              <div className="relative h-full w-full">
                <span className="absolute inset-0 bg-hover motion-safe:animate-pulse" />
                <img
                  className="relative h-full w-full object-cover"
                  src={`https://picsum.photos/seed/${photo.seed}/30/${Math.round((30 * photo.h) / photo.w)}`}
                  alt=""
                />
              </div>
            }
          />
        )}
      />
      <div ref={setSentinel} className="h-px w-full" />
    </div>
  );
}
