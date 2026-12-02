"use client";

import { Image } from "@/ui/skins";

export default function ImageBasicDemo() {
  return (
    <Image
      className="h-64 w-full"
      src="https://picsum.photos/seed/3/1200/800"
      alt="Random image"
      previewSrc="https://picsum.photos/seed/3/100/100"
      fullSrc="https://picsum.photos/seed/3/1200/800"
    />
  );
}
