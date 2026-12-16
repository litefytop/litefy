---
name: ui-source

description: 写或改 Litefy UI 库源码（骨架、皮肤、utils）。用户要改组件结构、行为、外观串或公共工具函数时使用。
---

# UI 库源码

范围只有 `app/ui/` 三个域：`components/`（骨架：结构与行为）、`skins/`（外观串）、`utils/`（工具函数）。方案取值看 `app/ui/schemes/<slug>/design.md`，通用外观律看 delivery 技能 `references/skin-rules.md`，无障碍下限看 `.agents/skills/ui-rules/SKILL.md`。

## DO NOT

1. 不写注释；参数与内部命名默认英文。
2. 不用 `contrast-color()` 替代现成配对：文字色取与背景色配对的 `*-foreground` 令牌，只有背景色来自运行期数据（消费者传色、图表序列色、图片压字）的槽位才用它。
3. 不自造词、不用简写代称：取设计系统与 CSS 通行词，加既有后缀 `-foreground` / `-hover`；一个语义只许一个名字，既有族能表达的不开新前缀或新起族名。
4. 不用 React 18 API：`forwardRef` 等已废弃，`ref` 是 props 属性（React 19）。
5. 样式不进 props（用户定 2026-12-14）：消费方改外观只有 `className` 与 `style` 两个通道；禁止新增接收类串或样式对象的专用 prop（`panelClassName` / `panelStyle` 一类）。定位、尺寸等运行期值走既有 `styles` 槽。
6. `className` 语义统一为根槽：组合容器的 `className` 等价根槽别名，经 `mergeSlots` 排在 `classNames.<root>` 之后（Input / Select 先例）；内部槽一律走 `classNames` / `styles`，不给 `className` 第二落点。
7. 不手改生成物：新增或改名组件同步 registry 口径，`app/generated/` 与 `public/r/` 由脚本生成。

## 源码律

1. 按蓝图施工：骨架看 `.agents/docs/blueprints/app/ui/components/<name>.md`，皮肤看 `.agents/docs/blueprints/app/ui/skins/<name>.md`；蓝图与实现冲突时停下报告，不自行改蓝图。
2. 写或改皮肤串前读 delivery 技能 `references/skin-rules.md`：通用外观律，方案无关、全库一份。
3. 布局稳定律：重排由样式与内容变化触发、与结果尺寸无关——切换态组件（tabs / 分段 / 步进器 / 轮播 / loading 态）外框尺寸恒定，用 `min-height`、固定 grid 轨道、预留道、`h-full` 拉伸等纯 CSS 声明钉死，把内容变化的重排圈在盒内并保零位移；确需尺寸变化时，让变化落在已钉死尺寸的祖先之内，或以 `transform` / `opacity` 呈现；禁 JS 测量写回尺寸（强制同步布局）。
4. 单点合并律：一个元素的最终 class 串在挂载路径上只允许过一次 `cn`——皮肤合并后的串到骨架只许透传或 `filter(Boolean).join(" ")`（checkbox / button 骨架先例），禁止在外层再次 `cn`；同一串也不许经槽位折叠与透传两路重复挂上同一元素；模块层用 `cn` 构造变体常量不计入挂载路径。
5. 状态单极律：布尔状态只给其中一极写样式，另一极回落无样式的默认值——先查真假两极是否都显式声明了样式，若一极与默认值一致，反转语义取补命名，把样式挪到非默认一极，禁写例外态撤销默认态的覆盖类（如「是否拖动」反转为「是否静止」，动画令牌只挂 static 态，拖拽期间令牌缺席即无过渡，不写 `data-[dragging]:transition-none` 一类取消式覆盖）；减动效契约的 `motion-reduce:*` 不属此类。
6. 图标走 `references/icon-contract.md`：适配器、契约面、覆盖通道与门禁。
7. 非通用 hook 不建独立模块（用户定 2026-12-16）：只服务单个组件或组件族、且每次使用都必须有的状态逻辑，写成归属组件模块内的 hook（可导出给同族组件复用），随组件一并分发；可选能力（如表格虚拟滚动、抽屉拖拽、取色）才允许分离成独立 `utils/` hook 并配文档页与 registry 条目，跨组件复用的通用工具同此。

## 门禁

1. `pnpm types:check` 零警告（含 tsc 与七道脚本门禁）+ `pnpm lint` 零警告，报错当场清零，不带违规交付。
2. 无障碍：皮肤读 `.agents/skills/ui-rules/references/operable.md` 与 `.agents/skills/ui-rules/references/robust.md`，交付前按 `.agents/skills/ui-rules/references/verification.md` 走查。
3. 改 skins 类串后运行中的 dev server 可能不重建 Tailwind 产物（`@source` 扫描缓存）——页面无反应先重启 dev server 再排查，不要误判为代码问题。

## 交接

1. 门禁通过后必须转 `ui-docs` 技能交付 demo 与文档：行为变了改 `basic`，外观变体变了改 `variants`，再改文档正本；禁止跳过、禁止绕开手写。
2. 公开 hook 与组件源码不混入文档站提示或路由；站点侧的页面、外壳与样式入口走 `site-shell` 技能。
