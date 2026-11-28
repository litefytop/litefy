"use client";

import { Masonry } from "@/ui";
import { Image } from "@/ui/skins";

const photos = [
  { seed: "valley", w: 600, h: 800 },
  { seed: "harbor", w: 600, h: 450 },
  { seed: "aurora", w: 600, h: 600 },
  { seed: "cliff", w: 600, h: 900 },
  { seed: "dune", w: 600, h: 400 },
  { seed: "fjord", w: 600, h: 750 },
  { seed: "prairie", w: 600, h: 500 },
  { seed: "reef", w: 600, h: 880 },
  { seed: "tundra", w: 600, h: 480 },
];

export default function MasonryBasicDemo() {
  return (
    <Masonry
      items={photos}
      columns={{ base: 2, md: 3 }}
      getKey={(photo) => photo.seed}
      renderItem={(photo) => (
        <Image
          className="w-full"
          style={{ aspectRatio: `${photo.w} / ${photo.h}` }}
          src={`https://picsum.photos/seed/${photo.seed}/${photo.w}/${photo.h}`}
          alt={`Photo of ${photo.seed}`}
          loadingNode={
            <img
              className="h-full w-full object-cover"
              src={`https://picsum.photos/seed/${photo.seed}/30/${Math.round((30 * photo.h) / photo.w)}`}
              alt=""
            />
          }
        />
      )}
    />
  );
}
