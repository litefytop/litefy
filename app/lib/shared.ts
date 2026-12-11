export const appName = "Litefy UI";
export const siteUrl = "https://litefy.top";
export const docsRoute = "/docs";
export const docsImageRoute = "/og/docs";
export const docsContentRoute = "/llms.mdx/docs";

export const gitConfig = {
  user: "litefytop",
  repo: "litefy",
  branch: "main",
};

/** 跨文件共享的 UI 标签字典（用户定 2026-12-11：文案一律字典，禁语言三元与按语言分支的工厂）。 */
const SHARED_LABELS = {
  tabsScroll: {
    en: { prevLabel: "Scroll tabs left", nextLabel: "Scroll tabs right" },
    zh: { prevLabel: "向左滚动标签", nextLabel: "向右滚动标签" },
  },
  numberField: {
    en: { incrementLabel: "Increase", decrementLabel: "Decrease" },
    zh: { incrementLabel: "增加", decrementLabel: "减少" },
  },
  dialogClose: { en: "Close (ESC)", zh: "关闭（Esc）" },
  transferMove: {
    en: { moveRightLabel: "Move right", moveLeftLabel: "Move left" },
    zh: { moveRightLabel: "选中项移到右侧", moveLeftLabel: "选中项移到左侧" },
  },
  chatInput: {
    en: { attachLabel: "Attach image", sendLabel: "Send", removeLabel: "Remove image" },
    zh: { attachLabel: "添加图片", sendLabel: "发送", removeLabel: "移除图片" },
  },
} as const;

export type SharedLabelKey = keyof typeof SHARED_LABELS;

/** 按字典键与归一语言取标签；lang 非 zh 一律回 en。 */
export function labelsOf<K extends SharedLabelKey>(
  key: K,
  lang: string,
): (typeof SHARED_LABELS)[K]["en"] {
  const entry = SHARED_LABELS[key];
  return (lang === "zh" ? entry.zh : entry.en) as (typeof SHARED_LABELS)[K]["en"];
}
