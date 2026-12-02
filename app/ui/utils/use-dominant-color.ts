import { useEffect, useState } from "react";

/* Dominant color of an image, computed client-side: draw to a small canvas,
   bucket pixels into 4-bit-per-channel bins and average the largest bin.
   Needs a CORS-readable image (crossOrigin="anonymous"); a tainted canvas or
   failed load keeps the fallback. Effects never run during SSR, so the hook
   is server-safe: it just returns the fallback until the image loads. */
export function useDominantColor(src: string, fallback = "#e0e0e0") {
  const [color, setColor] = useState(fallback);
  useEffect(() => {
    if (!src) return;
    let alive = true;
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.addEventListener(
      "load",
      () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = 32;
          canvas.height = 32;
          const ctx = canvas.getContext("2d");
          if (!ctx) return;
          ctx.drawImage(image, 0, 0, 32, 32);
          const { data } = ctx.getImageData(0, 0, 32, 32);
          const buckets = new Map<number, { r: number; g: number; b: number; n: number }>();
          for (let i = 0; i < data.length; i += 4) {
            if (data[i + 3] < 125) continue;
            const key = ((data[i] >> 4) << 8) | ((data[i + 1] >> 4) << 4) | (data[i + 2] >> 4);
            const bin = buckets.get(key) ?? { r: 0, g: 0, b: 0, n: 0 };
            bin.r += data[i];
            bin.g += data[i + 1];
            bin.b += data[i + 2];
            bin.n += 1;
            buckets.set(key, bin);
          }
          let best: { r: number; g: number; b: number; n: number } | undefined;
          for (const bin of buckets.values()) {
            if (!best || bin.n > best.n) best = bin;
          }
          if (!best || !alive) return;
          const toHex = (v: number) => Math.round(v / best.n).toString(16).padStart(2, "0");
          setColor(`#${toHex(best.r)}${toHex(best.g)}${toHex(best.b)}`);
        } catch {
          /* tainted canvas — keep the fallback color */
        }
      },
      { once: true },
    );
    image.addEventListener(
      "error",
      () => {
        if (alive) setColor(fallback);
      },
      { once: true },
    );
    image.src = src;
    return () => {
      alive = false;
    };
  }, [src, fallback]);
  return color;
}
