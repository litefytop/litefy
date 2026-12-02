export interface TemplatePart {
  en: string;
  zh: string;
  href: string;
}

export interface TemplateCopy {
  title: { en: string; zh: string };
  desc: { en: string; zh: string };
  category: string;
  /** 缩略呈现：page = 包 64rem 桌面画布；panel = 面板本体原尺寸 */
  thumb: "page" | "panel";
  parts: TemplatePart[];
}

export const TEMPLATE_CATEGORIES: { value: string; en: string; zh: string }[] = [
  { value: "all", en: "All", zh: "全部" },
  { value: "tool", en: "Tools", zh: "工具" },
  { value: "list", en: "Lists", zh: "列表" },
  { value: "gallery", en: "Gallery", zh: "目录" },
  { value: "settings", en: "Settings", zh: "设置" },
  { value: "dialog", en: "Dialog", zh: "弹窗" },
  { value: "login", en: "Login", zh: "登录" },
];

export const TEMPLATE_COPY: Record<string, TemplateCopy> = {
  "appearance-panel": {
    title: { en: "Appearance & Motion Panel", zh: "外观与动效面板" },
    desc: {
      en: "Popover body anchored in topbar/sidebar — appearance, motion and palette, wired to useTheme, useMotionPreference and the color-swatch ramp; not a settings page.",
      zh: "顶栏/侧栏 Popover 的面板内容——外观、动效与色板三节，挂 useTheme、useMotionPreference 与 ColorSwatch 色档切换；不是设置页。",
    },
    category: "tool",
    thumb: "panel",
    parts: [
      { en: "SegmentGroup", zh: "SegmentGroup", href: "/docs/component/segment-group" },
      { en: "ColorSwatch", zh: "ColorSwatch", href: "/docs/component/color-swatch" },
      { en: "useTheme", zh: "useTheme", href: "/docs/utils/use-theme" },
      {
        en: "useMotionPreference",
        zh: "useMotionPreference",
        href: "/docs/utils/use-motion-preference",
      },
    ],
  },
  settings: {
    title: { en: "Settings Form", zh: "设置表单" },
    desc: {
      en: "One continuously scrolling settings form — grouped sections with segment, select, slider and switches, each wired to real state.",
      zh: "单页纵向滚动的设置表单——分组区块混排分段、下拉、滑块与开关，各自挂真实状态。",
    },
    category: "settings",
    thumb: "page",
    parts: [
      { en: "SegmentGroup", zh: "SegmentGroup", href: "/docs/component/segment-group" },
      { en: "Select", zh: "Select", href: "/docs/component/select" },
      { en: "Slider", zh: "Slider", href: "/docs/component/slider" },
      { en: "Switch", zh: "Switch", href: "/docs/component/switch" },
      { en: "useTheme", zh: "useTheme", href: "/docs/utils/use-theme" },
    ],
  },
  "settings-dialog": {
    title: { en: "Settings Dialog", zh: "设置弹窗" },
    desc: {
      en: "Preferences inside a modal — a section list on the left swaps the pane on the right, so configuration happens without leaving the page.",
      zh: "模态容器里的偏好设置——左侧分节列表切换右侧面板，不离开当前页完成配置。",
    },
    category: "settings",
    thumb: "page",
    parts: [
      { en: "Dialog", zh: "Dialog", href: "/docs/component/dialog" },
      { en: "Select", zh: "Select", href: "/docs/component/select" },
      { en: "Switch", zh: "Switch", href: "/docs/component/switch" },
    ],
  },
  "settings-panels": {
    title: { en: "Settings Panels", zh: "设置面板" },
    desc: {
      en: "A persistent section rail swaps the working pane beside it, and rows edit in place rather than opening a separate form.",
      zh: "常驻分节栏切换右侧工作面板，偏好行就地编辑，不另开表单页。",
    },
    category: "settings",
    thumb: "page",
    parts: [
      { en: "Select", zh: "Select", href: "/docs/component/select" },
      { en: "Switch", zh: "Switch", href: "/docs/component/switch" },
    ],
  },
  "confirm-delete": {
    title: { en: "Confirm Delete", zh: "危险确认" },
    desc: {
      en: "A destructive entry opens a confirmation dialog — consequence in the body, danger confirm, text cancel.",
      zh: "删除入口弹确认框——正文说清后果，danger 确认、text 取消。",
    },
    category: "dialog",
    thumb: "page",
    parts: [
      { en: "Dialog", zh: "Dialog", href: "/docs/component/dialog" },
      { en: "Button", zh: "Button", href: "/docs/component/button" },
    ],
  },
  login: {
    title: { en: "Login", zh: "登录页" },
    desc: {
      en: "A centered card hosting a vertical login form with a full-width submit.",
      zh: "居中卡片承载纵向登录表单，全宽提交键。",
    },
    category: "login",
    thumb: "page",
    parts: [
      { en: "Form", zh: "Form", href: "/docs/component/form" },
      { en: "Card", zh: "Card", href: "/docs/component/card" },
      { en: "Password", zh: "Password", href: "/docs/component/password" },
    ],
  },
  "article-list": {
    title: { en: "Article List", zh: "文章列表" },
    desc: {
      en: "Article feed with thumbnails, category, summary, read count and time — one row per article.",
      zh: "带缩略图、分类、摘要、阅读量与时间的文章流——每篇文章一行。",
    },
    category: "list",
    thumb: "page",
    parts: [{ en: "List", zh: "List", href: "/docs/component/list" }],
  },
  "download-list": {
    title: { en: "Release Assets", zh: "下载列表" },
    desc: {
      en: "A GitHub Releases style section — a collapsible Assets panel with file icons, bold links, sha256 with copy, size and time on the same row, plus a reactions row.",
      zh: "GitHub Releases 风格——可折叠的 Assets 面板：文件图标、加粗链接、sha256 与复制按钮、大小和时间同行显示，底部附表情反应行。",
    },
    category: "list",
    thumb: "page",
    parts: [
      { en: "Disclosure", zh: "Disclosure", href: "/docs/component/disclosure" },
      { en: "List", zh: "List", href: "/docs/component/list" },
    ],
  },
  "app-gallery": {
    title: { en: "App Gallery", zh: "应用商店" },
    desc: {
      en: "An app store grid — each tile centers its image on a dominant-color backdrop computed from the image via canvas, with the app name below and a download outline chip at the end of the last line.",
      zh: "应用商店网格——每格图片居中，四周背景是 canvas 从图片算出的主色，下方一行应用名，末行末尾是 Download 描边 chip。",
    },
    category: "gallery",
    thumb: "page",
    parts: [
      { en: "Card", zh: "Card", href: "/docs/component/card" },
      { en: "ChipGroup", zh: "ChipGroup", href: "/docs/component/chip-group" },
    ],
  },
  "app-admin": {
    title: { en: "App Store Admin", zh: "应用商店管理" },
    desc: {
      en: "An internal ops console — a section sidebar, a publish form with upload and a listed-app table with switches and row actions, all wired to local state.",
      zh: "内网运维后台——分节侧栏、带上传的发布表单、含开关与行操作的上架应用表格，全部接本地状态。",
    },
    category: "gallery",
    thumb: "page",
    parts: [
      { en: "Table", zh: "Table", href: "/docs/component/table" },
      { en: "Upload", zh: "Upload", href: "/docs/component/upload" },
      { en: "Switch", zh: "Switch", href: "/docs/component/switch" },
      { en: "Input", zh: "Input", href: "/docs/component/input" },
      { en: "Select", zh: "Select", href: "/docs/component/select" },
    ],
  },
};

export const TEMPLATE_ORDER = Object.keys(TEMPLATE_COPY);
