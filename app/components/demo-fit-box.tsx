"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface DemoFitBoxProps {
  children: ReactNode;
  /**
   * fill：填满定高容器并垂直居中（示例墙预览区）。
   * auto：宽度受限时等比缩放，高度随缩放结果（模板画廊整页画布）。
   */
  fit?: "fill" | "auto";
  /**
   * 档位阶梯（fill 用）：连续缩放比向下取最近档位——同档同倍数，档位由 demo
   * 自身尺寸决定，与其它卡无关，滚动加载不触发重排。低于全部档位时取最小档兜底。
   */
  scaleLadder?: number[];
}

export function DemoFitBox({ children, fit = "fill", scaleLadder }: DemoFitBoxProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [fitState, setFitState] = useState<{ scale: number; height: number; top: number } | null>(
    null,
  );

  useEffect(() => {
    const box = boxRef.current;
    const inner = innerRef.current;
    if (!box || !inner) return;
    let frame = 0;
    const measure = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const availableWidth = box.clientWidth;
        const naturalWidth = inner.scrollWidth;
        const naturalHeight = inner.offsetHeight;
        if (!availableWidth || !naturalWidth || !naturalHeight) return;
        const availableHeight = box.clientHeight;
        let scale =
          fit === "fill"
            ? Math.min(1, availableHeight / naturalHeight, availableWidth / naturalWidth)
            : Math.min(1, availableWidth / naturalWidth);
        if (fit === "fill" && scaleLadder?.length) {
          const ladder = scaleLadder.toSorted((a, b) => b - a);
          scale = ladder.find((step) => step <= scale) ?? ladder.at(-1)!;
        }
        const height = naturalHeight * scale;
        const top = fit === "fill" ? Math.max(0, (availableHeight - height) / 2) : 0;
        setFitState({ scale, height, top });
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(inner);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [fit, scaleLadder]);

  return (
    <div
      ref={boxRef}
      className={fit === "fill" ? "relative h-full w-full" : "relative w-full"}
      style={fit === "auto" && fitState ? { height: fitState.height } : undefined}
    >
      <div
        className="absolute inset-x-0 flex items-start justify-center"
        style={fitState ? { top: fitState.top, height: fitState.height } : { top: 0 }}
      >
        <div
          ref={innerRef}
          className="flex w-full flex-col items-center"
          style={
            fitState
              ? { transform: `scale(${fitState.scale})`, transformOrigin: "top center" }
              : undefined
          }
        >
          {children}
        </div>
      </div>
    </div>
  );
}
