"use client";

import { useParams } from "react-router";
import { useMotionPreference, useReducedMotion, type MotionMode } from "@/ui/utils";

const MODE_LABELS: Record<"zh" | "en", Record<MotionMode, string>> = {
  zh: { system: "跟随系统", reduce: "减少动态", full: "完整动态" },
  en: { system: "System", reduce: "Reduce", full: "Full" },
};

const LABELS = {
  en: {
    systemPreference: "System preference: ",
    appSetting: "App setting: ",
    result: "Result: ",
    paused: " — animations are paused.",
    playing: " — animations play.",
  },
  zh: {
    systemPreference: "系统偏好：",
    appSetting: "应用内设置：",
    result: "实际结果：",
    paused: "，动画类示例会暂停。",
    playing: "，动画类示例会播放。",
  },
} as const;

export function MotionPreferenceStatus() {
  const systemReduced = useReducedMotion();
  const motion = useMotionPreference();
  const { lang } = useParams<{ lang?: string }>();
  const zh = lang === "zh";
  const systemValue = systemReduced ? "reduce" : "no-preference";
  const effective = motion.reduced ? "paused" : "playing";

  return (
    <div role="status" className="flex flex-col gap-1 text-sm">
      <p className="m-0">
        {LABELS[zh ? "zh" : "en"].systemPreference}
        <code>{systemValue}</code>
      </p>
      <p className="m-0">
        {LABELS[zh ? "zh" : "en"].appSetting}
        {MODE_LABELS[zh ? "zh" : "en"][motion.mode]}
      </p>
      <p className="m-0">
        {LABELS[zh ? "zh" : "en"].result}
        <code>{effective}</code>
        {LABELS[zh ? "zh" : "en"][motion.reduced ? "paused" : "playing"]}
      </p>
    </div>
  );
}
