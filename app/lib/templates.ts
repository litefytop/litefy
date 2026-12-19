export interface TemplatePart {
  en: string;
  zh: string;
  href: string;
}

export interface TemplateCopy {
  title: { en: string; zh: string };
  desc: { en: string; zh: string };
  category: string;
  thumb: "page" | "panel";
  parts: TemplatePart[];
}

export const TEMPLATE_CATEGORIES: { value: string; en: string; zh: string }[] = [
  { value: "all", en: "All", zh: "全部" },
  { value: "layout", en: "Layout", zh: "布局" },
  { value: "sidebar", en: "Sidebar", zh: "侧栏" },
  { value: "dashboard", en: "Dashboard", zh: "看板" },
  { value: "table", en: "Table", zh: "表格" },
  { value: "content", en: "Content", zh: "内容" },
  { value: "settings", en: "Settings", zh: "设置" },
  { value: "marketing", en: "Marketing", zh: "营销" },
  { value: "auth", en: "Auth", zh: "登录" },
];

export const TEMPLATE_COPY: Record<string, TemplateCopy> = {
  "bento-grid": {
    title: { en: "Bento Grid Page", zh: "Bento 布局页" },
    desc: {
      en: "A changelog-style page built as a card mosaic — headline, hero and side cards in one row, four feature cells, three stat cells and a footer; structure ships reviewed, content fills in.",
      zh: "更新日志风格的卡片拼贴整页——标题区、hero 主卡与侧卡同排、四格特性卡、三格统计条与页脚说明；结构审定一次，内容填槽。",
    },
    category: "layout",
    thumb: "page",
    parts: [],
  },
  "f-pattern": {
    title: { en: "F-Pattern Reading Page", zh: "F 型阅读页" },
    desc: {
      en: "An article page following the F-shaped scan — a full-width masthead, one long main column flowing down the left, and a quiet rail with table of contents, related links and tags beside it.",
      zh: "遵循 F 型扫读动线的文章页——通栏页头，左侧纵向内容主列连续分节，右侧随行辅助栏承载目录、相关阅读与标签。",
    },
    category: "layout",
    thumb: "page",
    parts: [],
  },
  editorial: {
    title: { en: "Editorial Feature", zh: "杂志专题页" },
    desc: {
      en: "A magazine feature page — a large serif headline over an asymmetric masthead, two-column flowing body, a freestanding pull quote, and generous rhythm between sections.",
      zh: "杂志专题页——大字号衬线标题压不对称页头，双栏正文自然流，独立拉引大字，区块间强留白节奏。",
    },
    category: "layout",
    thumb: "page",
    parts: [],
  },
  "swiss-grid": {
    title: { en: "Swiss Spec Sheet", zh: "规格网格页" },
    desc: {
      en: "An engineering-style measurement sheet — a full brand-color hero block, numbered spec cells with monospaced figures and hairline separators, and a revision footer.",
      zh: "工程感规格表——整块品牌色 hero、编号 + 等宽数字的规格格、发丝分隔线与修订页脚。",
    },
    category: "layout",
    thumb: "page",
    parts: [],
  },
  "hero-split": {
    title: { en: "Hero Split Landing", zh: "落地页" },
    desc: {
      en: "A classic landing page — copy and a primary/outline CTA pair on the left, a rounded framed image on the right, and a stack that puts text first on narrow screens.",
      zh: "经典左文右图落地页——左侧文案与 primary / outline 双 CTA，右侧圆角卡面图片，窄屏文案优先堆叠。",
    },
    category: "layout",
    thumb: "page",
    parts: [{ en: "Button", zh: "Button", href: "/docs/component/button" }],
  },
  "center-stage": {
    title: { en: "Center Stage", zh: "居中舞台页" },
    desc: {
      en: "A single-focal-point page — one centered card carries the whole message with a lone CTA, and the surrounding whitespace does the rest.",
      zh: "单焦点大区块页——整页居中一张卡承载全部信息与唯一 CTA，环绕留白承托焦点。",
    },
    category: "layout",
    thumb: "page",
    parts: [{ en: "Button", zh: "Button", href: "/docs/component/button" }],
  },
  "app-shell": {
    title: { en: "Collapsible Sidebar", zh: "折叠侧栏" },
    desc: {
      en: "A persistent workspace shell with a collapsible sidebar — brand block and tree navigation in a muted sidebar, a user account cell with a dropdown menu pinned to the sidebar footer, and a content pane beside it; the sidebar folds away on narrow screens and a compact top bar takes over the account menu.",
      zh: "常驻应用壳的折叠侧栏——侧栏用次要底色承载品牌块与树形导航，尾部固定带下拉菜单的用户信息块，右侧为内容面板；窄屏侧栏整体收起，由顶栏的头像菜单接管。",
    },
    category: "sidebar",
    thumb: "page",
    parts: [
      { en: "Sidebar", zh: "Sidebar", href: "/docs/component/sidebar" },
      { en: "Tree", zh: "Tree", href: "/docs/component/tree" },
      { en: "Avatar", zh: "Avatar", href: "/docs/component/avatar" },
      { en: "DropdownMenu", zh: "DropdownMenu", href: "/docs/component/dropdown-menu" },
      { en: "List", zh: "List", href: "/docs/component/list" },
    ],
  },
  "conversation-sidebar": {
    title: { en: "Conversation Sidebar", zh: "会话条目侧栏" },
    desc: {
      en: "A chat workspace with a conversation history sidebar — New chat and time-grouped ConversationItem rows with title, time, summary and row actions sit in a muted Sidebar; the sidebar toggles in flow so the message pane beside it expands or recedes, with the active thread shown as a Chat stream.",
      zh: "以会话历史为侧栏的聊天工作台——次要底色的 Sidebar 承载 New chat 与按时间分组的 ConversationItem 行（标题、时间、摘要与行内操作）；侧栏在文档流内开合让右侧消息面板伸缩，当前会话以 Chat 消息流呈现。",
    },
    category: "sidebar",
    thumb: "page",
    parts: [
      { en: "Sidebar", zh: "Sidebar", href: "/docs/component/sidebar" },
      { en: "ConversationItem", zh: "ConversationItem", href: "/docs/component/conversation-item" },
      { en: "Chat", zh: "Chat", href: "/docs/component/chat" },
      { en: "Button", zh: "Button", href: "/docs/component/button" },
    ],
  },
  "docked-sidebar": {
    title: { en: "Non-collapsing Sidebar", zh: "不折叠侧栏" },
    desc: {
      en: "The collapsible shell's sidebar kept unfolded — brand block, tree-list navigation that never folds and a footer account cell stay visible beside the content pane at every width; on narrow screens the layout stacks instead of collapsing the sidebar or swapping in a top bar menu.",
      zh: "折叠侧栏展开不收起的样子——品牌块、不带折叠的常显树列表导航与尾部用户信息块常驻内容面板旁，任何宽度都不收起，窄屏改为上下堆叠而不折叠侧栏或换顶栏菜单。",
    },
    category: "sidebar",
    thumb: "page",
    parts: [
      { en: "Sidebar", zh: "Sidebar", href: "/docs/component/sidebar" },
      { en: "TreeList", zh: "TreeList", href: "/docs/component/tree-list" },
      { en: "Avatar", zh: "Avatar", href: "/docs/component/avatar" },
      { en: "DropdownMenu", zh: "DropdownMenu", href: "/docs/component/dropdown-menu" },
      { en: "List", zh: "List", href: "/docs/component/list" },
    ],
  },
  dashboard: {
    title: { en: "Overview Dashboard", zh: "数据看板" },
    desc: {
      en: "An overview page — a row of stat cards with monospaced figures and trends, a recent-activity list below, headers and footers trimmed to the essentials.",
      zh: "概览页——等宽数字与趋势说明的 stat 卡行，下方接最近活动列表，页头页脚只留必需。",
    },
    category: "dashboard",
    thumb: "page",
    parts: [{ en: "List", zh: "List", href: "/docs/component/list" }],
  },
  "dashboard-analytics": {
    title: { en: "Analytics Dashboard", zh: "分析看板" },
    desc: {
      en: "An acquisition view — a range segmented control over four stat cards with live mini trends, a dual-axis revenue and conversion chart, and a channel treemap beside it.",
      zh: "获客视角——时间范围分段控件压四张带迷你走势的 stat 卡，主区是双轴收入与转化图，右侧渠道构成矩形树图。",
    },
    category: "dashboard",
    thumb: "page",
    parts: [
      { en: "SegmentGroup", zh: "SegmentGroup", href: "/docs/component/segment-group" },
      { en: "Sparkline", zh: "Sparkline", href: "/docs/component/sparkline" },
      { en: "DualAxes", zh: "DualAxes", href: "/docs/component/dual-axes" },
      { en: "Treemap", zh: "Treemap", href: "/docs/component/treemap" },
    ],
  },
  "dashboard-finance": {
    title: { en: "Finance Dashboard", zh: "财务看板" },
    desc: {
      en: "A finance view — three recurring-revenue stats with mini trends, the revenue bridge as a waterfall, and stacked bookings by type underneath.",
      zh: "财务视角——三项经常性收入 stat 配迷你走势，收入桥用瀑布图展开，下方是分类型堆叠订座。",
    },
    category: "dashboard",
    thumb: "page",
    parts: [
      { en: "Sparkline", zh: "Sparkline", href: "/docs/component/sparkline" },
      { en: "Waterfall", zh: "Waterfall", href: "/docs/component/waterfall" },
      { en: "Bar", zh: "Bar", href: "/docs/component/bar" },
    ],
  },
  "filter-table": {
    title: { en: "Filter Table", zh: "筛选表格" },
    desc: {
      en: "A clinical workbench in one framed container — a compact patient search and common-filter bar (Patient, Status, Department) with less-used fields folded under More filters, Reset and Search actions, and a multi-column lab request table with status tags, row actions and paging below.",
      zh: "单容器一体的临床工作台式筛选表格——顶部患者搜索与常用筛选条（Patient、Status、Department），非常用字段折进 More filters 展开为顶标签表单，配重置与查询按钮，下方是多列检验申请表，带状态标签、行操作与分页。",
    },
    category: "table",
    thumb: "page",
    parts: [
      { en: "Collapse", zh: "Collapse", href: "/docs/component/collapse" },
      { en: "Input", zh: "Input", href: "/docs/component/input" },
      { en: "Select", zh: "Select", href: "/docs/component/select" },
      { en: "Table", zh: "Table", href: "/docs/component/table" },
      { en: "Pagination", zh: "Pagination", href: "/docs/component/pagination" },
      { en: "Button", zh: "Button", href: "/docs/component/button" },
    ],
  },
  "filter-table-floating": {
    title: { en: "Floating-Label Filter Table", zh: "浮动标签筛选表格" },
    desc: {
      en: "The same clinical workbench filter table with floating labels — compact fields keep their labels inside the controls, while the common filters, reverse More filters panel, Reset and Search actions, multi-column lab request table and paging stay unchanged.",
      zh: "与筛选表格同构的临床工作台模板，表单改用浮动标签——标签收进控件内部，常用筛选条、反向 More filters 折叠面板、重置与查询按钮、多列检验申请表与分页保持一致。",
    },
    category: "table",
    thumb: "page",
    parts: [
      { en: "Collapse", zh: "Collapse", href: "/docs/component/collapse" },
      { en: "Input", zh: "Input", href: "/docs/component/input" },
      { en: "Select", zh: "Select", href: "/docs/component/select" },
      { en: "Table", zh: "Table", href: "/docs/component/table" },
      { en: "Pagination", zh: "Pagination", href: "/docs/component/pagination" },
      { en: "Button", zh: "Button", href: "/docs/component/button" },
    ],
  },
  "article-list": {
    title: { en: "Article List", zh: "文章列表" },
    desc: {
      en: "Article feed with thumbnails, category, summary, read count and time — one row per article.",
      zh: "带缩略图、分类、摘要、阅读量与时间的文章流——每篇文章一行。",
    },
    category: "content",
    thumb: "page",
    parts: [{ en: "List", zh: "List", href: "/docs/component/list" }],
  },
  "download-list": {
    title: { en: "Release Assets", zh: "下载列表" },
    desc: {
      en: "A GitHub Releases style section — a collapsible Assets panel with file icons, bold links, sha256 with copy, size and time on the same row, plus a reactions row.",
      zh: "GitHub Releases 风格——可折叠的 Assets 面板：文件图标、加粗链接、sha256 与复制按钮、大小和时间同行显示，底部附表情反应行。",
    },
    category: "content",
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
    category: "content",
    thumb: "page",
    parts: [
      { en: "Card", zh: "Card", href: "/docs/component/card" },
      { en: "ChipGroup", zh: "ChipGroup", href: "/docs/component/chip-group" },
    ],
  },
  admin: {
    title: { en: "Admin Console", zh: "后台管理" },
    desc: {
      en: "A workspace console — a top bar with search and avatar, a vertical section rail, and a members table with role filter, paging, a roles matrix and an audit log.",
      zh: "工作区后台——顶栏品牌、搜索与头像，纵向分节栏切换成员表（角色筛选 + 分页）、角色矩阵与审计日志。",
    },
    category: "settings",
    thumb: "page",
    parts: [
      { en: "Tabs", zh: "Tabs", href: "/docs/component/tabs" },
      { en: "DataTable", zh: "DataTable", href: "/docs/component/data-table" },
      { en: "Pagination", zh: "Pagination", href: "/docs/component/pagination" },
      { en: "List", zh: "List", href: "/docs/component/list" },
    ],
  },
  "settings-dialog": {
    title: { en: "Settings Dialog", zh: "弹窗设置" },
    desc: {
      en: "An app-style settings modal shown in its open state over a dimmed canvas — an icon rail on the left, the section title up top, and two or three labeled groups of icon rows per section mixing segment, select, switch and kbd controls wired to real state. Desktop-app shape: preferences open in place instead of a dedicated route.",
      zh: "应用式设置弹窗——以打开态叠在压暗画布上：左侧带图标分节栏，顶栏标题随节切换，每节两三个分组块、行行带图标，混排分段、下拉、开关与快捷键，各挂真实状态；桌面应用形态，偏好就地弹出而非独立设置页。",
    },
    category: "settings",
    thumb: "page",
    parts: [
      { en: "Tabs", zh: "Tabs", href: "/docs/component/tabs" },
      { en: "SegmentGroup", zh: "SegmentGroup", href: "/docs/component/segment-group" },
      { en: "Select", zh: "Select", href: "/docs/component/select" },
      { en: "Switch", zh: "Switch", href: "/docs/component/switch" },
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
  "settings-panels": {
    title: { en: "Settings Panels", zh: "设置面板" },
    desc: {
      en: "A persistent section rail swaps the working pane beside it, and rows edit in place rather than opening a separate form.",
      zh: "常驻分节栏切换右侧工作面板，偏好行就地编辑，不另开表单页。",
    },
    category: "settings",
    thumb: "page",
    parts: [
      { en: "Tabs", zh: "Tabs", href: "/docs/component/tabs" },
      { en: "Select", zh: "Select", href: "/docs/component/select" },
      { en: "Switch", zh: "Switch", href: "/docs/component/switch" },
    ],
  },
  pricing: {
    title: { en: "Pricing Page", zh: "定价页" },
    desc: {
      en: "A three-tier pricing page — identical accent cards where emphasis comes from a Popular badge and a primary CTA, feature lists as plain rows, and a centered header.",
      zh: "三档定价页——同构卡面，强调只靠 Popular 徽标与 primary 实心 CTA，特性清单纯文本行，页头居中。",
    },
    category: "marketing",
    thumb: "page",
    parts: [{ en: "Button", zh: "Button", href: "/docs/component/button" }],
  },
  login: {
    title: { en: "Login", zh: "登录页" },
    desc: {
      en: "A centered card hosting a vertical login form with a full-width submit.",
      zh: "居中卡片承载纵向登录表单，全宽提交键。",
    },
    category: "auth",
    thumb: "page",
    parts: [
      { en: "Form", zh: "Form", href: "/docs/component/form" },
      { en: "Card", zh: "Card", href: "/docs/component/card" },
      { en: "Password", zh: "Password", href: "/docs/component/password" },
    ],
  },
};

export const TEMPLATE_ORDER = Object.keys(TEMPLATE_COPY);
