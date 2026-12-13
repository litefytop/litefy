# 颜色工具主体（routes/tools-color-view.tsx）

做什么：四条车道共用一份的颜色工具页面主体——`ColorToolsView` 组件与 `toolsColorMeta(prefix)` meta 工厂都在本文件，车道差异由各薄路由文件自答（样式入口、前缀），主体不重复实现、不在各道分支判定车道。

## 组合

- [docs-shell](../components/docs-shell.md) — `HomeShell` 页面壳：顶栏、页脚工具区（底部「文档」与「颜色工具」文字链）与主题状态

## 步骤

1. meta 工厂 `toolsColorMeta(prefix)`：canonical 随车道前缀（`/neo/zh/tools/color` 形）与 socialMeta；文案与标题随路由语言，语言切换与返回文档链接经 `toSchemeHref` 留在本道。
2. 页面用 `HomeShell` + `SiteSkinProvider`（`siteSkin`）。
3. 三项能力：前景色按透明度对背景色合成并给出实际颜色；文字色与背景色按 WCAG 计算对比度并标注达到的等级；方案令牌的纯色板速览与配对对比。
4. **纯颜色输入**：每个颜色槽 = 原生取色器（`input[type=color]`）+ 文本框双向同步，取色器侧固定 HEX；文本框接受可解析的 CSS 颜色——HEX、`rgb()`、`hsl()`、`lab()`、`lch()`、`oklab()`、`oklch()`、`color(srgb…)`（解析与色彩空间转换正本在 `app/lib/color.ts`，lab / lch 为 CIE Lab → XYZ D50 → Bradford 适配到 D65 → 线性 sRGB，超出色域钳制；`none` 分量按 0 处理）；不接受 `var()` / `color-mix()`。透明度对「背景色」字段合成；对比卡对带 alpha 的文字色按「背景色」字段合成。默认值黑白起步（用户定 2026-12-11：不预置彩色示例）——合成卡前景 `#000000` / 背景色 `#ffffff`，对比卡文字色 `#000000` / 背景色 `#ffffff`；取色器槽必须有值，不设空默认。
5. **返回入口**：页头标题行（`flex items-center justify-between`）在标题右侧挂一个 outline 纯图标「返回」按钮（`ArrowLeft`，`aria-label` + `title` 给无障碍名），点击等价浏览器后退：有站内来路则 `navigate(-1)`，无站内来路则回退到本车道 `/docs`。取代原「文档」文字链——标题行与页脚两处「文档」重复，改成「返回」后语义更准且重复自然消失。`HomeShell` 底部页脚并排「文档」与「颜色工具」文字链；顶栏不加全站导航入口——移动端四枚图标已贴右边缘，再加会溢出。
6. 排版：左对齐页头（`text-2xl` 标题 + 一行副标题，不居中）；内容容器 `max-w-288` 居中、上下留白 `py-8`；双卡网格用 `grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))]`，按可用宽度自动增减列数、窄容器纵叠，卡片不被压扁（`items-start`）。
7. 密度三档：页面顶部一个 `DENSITY` 常量取 `compact` / `standard` / `relaxed`（默认 `standard`），映射到一组数字乘道 class 串——卡片内边距、模块间距、结果色板边长、令牌色块高与配对条高；开发者改这一个常量即换档，不新开令牌族、不写 JS 测量回写尺寸。密度是静态配置，不是运行时交互态。
8. 合成卡：字段行（前景色 / 互换 / 背景色 `sm:grid-cols-[1fr_auto_1fr]` 同行，`sm:items-end` 让按钮与输入框底对齐）→ 透明度行（`shrink-0` NumberStepper 三格步进壳 + `flex-1` Slider 同行，显式 `orientation="horizontal"`、常显值隐藏）→ 结果条（随密度档放大的大色板 + HEX/RGB 两行 mono + 右侧**仅 HEX 复制**按钮，`bg-muted` 条）。
9. **成对颜色互换**：合成卡（前景色 ↔ 背景色）与对比卡（文字色 ↔ 背景色）各放一个纯图标互换按钮（outline 纯图标形态，`aria-label` + `title`），点击一次性交换两字段值；窄屏纵叠、按钮居中自成一档；互换是纯 state 交换，不并入复制反馈；图标复用 `ArrowUpDown`（消费层 re-export，不改 face/adapter 图标面）。
10. **不设「填入对比度检查」按钮**：合成结果落哪个字段取决于用途，工具无法判断；只提供 HEX 复制，避免默认填背景造成错配。
11. 对比卡：字段行（文字色 / 互换 / 背景色同行）→ 预览条（背景有效色 = 背景色对页面白底合成；文字有效色 = 文字色对**背景有效色**合成，两色内联渲染：示例文字 + 右侧大号比值）→ 等级行（徽章自带阈值与 ✓/✗，无图例段）。带 alpha 的文字色叠在指定的背景色上算比值，不再固定按白底合成。
12. 卡内纵向节奏经 `classNames.inner` 整体换串施加（Card 的 `className` 落在外壳、内容承载在 inner 槽）：`flex flex-col gap-6 p-4`，密度档只换其中的间距与内边距数字乘道。
13. **纯色板模块**（独立整宽卡片，置于双卡之下）：枚举当前车道方案 26 枚颜色令牌（`@theme` 静态色板全量，独立状态文字别名除外），showcase 式大色块网格（色块直接 `var(--…)` 引用，零解析；色块高随密度档），每块为可聚焦按钮，**点击复制令牌原值**（`getComputedStyle` 读 `--…` 原文，不转 HEX）；块上只标令牌名，**不写颜色具体值**，原值进 `title` 与 sr-only 播报。
14. **配对对比模块**（独立整宽卡片，置于纯色板之下）：枚举 10 组语义配对——`background`/`foreground`、`muted`/`muted-foreground`、`accent`/`accent-foreground`、`disabled`/`disabled-foreground`、`primary`/`primary-foreground`、`destructive`/`destructive-foreground`、`info`/`info-foreground`、`success`/`success-foreground`、`warning`/`warning-foreground`；每条 = 背景铺 `X` 令牌色、示例文字 `Aa` 读 `X-foreground` 令牌色、尾部显示运行期实算比值与**实际达到的等级**（≥7 AAA、≥4.5 AA、≥3 仅大字、<3 未通过）；等级由比值推导；比值在挂载与外观切换后重算（`MutationObserver` 监听根元素 `class` / `style`）；**纯展示、不复制**。
15. 复制反馈统一走本地成功态，不用 toast，Button 组件零改动：结果条 HEX 复制钮显式传 `icon={<Copy/>}`，复制成功原位换成 check 徽标（success 背景圆底 + success-foreground check）；纯色板色块是「色块即按钮」的特殊形态，用原生 `<button>` + 语义令牌 class（`focus-visible:focus-ring`、`title` 挂原值），复制成功时色块中央原位换 check 徽标、令牌名零位移；各复制件挂 sr-only `role="status"` 播报复制结果，成功徽标 3 秒收回；配对对比条不挂复制态。
16. 文字色配对（`.agents/skills/site-shell/references/contrast.md`）：页头、字段标签、卡片说明与纯色板/配对条说明位于画布，读 `foreground`；HEX/RGB 结果条铺 `bg-muted`，整条配 `text-muted-foreground`；条内 outline 按钮保留自己的 `bg-background text-foreground`；配对对比条由令牌成对取值，不另配文字色。
