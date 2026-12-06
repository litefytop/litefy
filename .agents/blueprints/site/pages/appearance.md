# 主题编辑器（routes/appearance-view.tsx · routes/appearance.tsx · routes/neo-appearance.tsx · routes/flat-appearance.tsx · routes/neon-appearance.tsx）

- 编辑器只存在于默认路由：`/:lang/tools/appearance`（`routes/appearance.tsx`，最小车道 = 自定义槽）。三条预设车道的 `tools/appearance` 路由保留文件占位但只做重定向——`<Navigate to="/{lang}/tools/appearance" replace />`（lang 取路由参数，缺省站点默认语言），不挂任何皮肤或样式入口。页面中文名「主题编辑器」，英文名 `Theme Editor`。
- 页面用 `HomeShell` + `SiteSkinProvider`（`siteSkin`）；页头左对齐（标题 + 一行副标题「调整自定义风格的配色与形状，实时预览。」/ `Tune the custom style's colours and shape, preview it live.`），标题右侧 outline 纯图标「返回」按钮语义同颜色工具（有站内来路 `navigate(-1)`，无来路回 `/{lang}/docs`）；`meta` canonical 指向 `${siteUrl}/{lang}/tools/appearance`。
- 内容容器 `max-w-288` 居中、`py-8`；页头下主体两栏 `lg:grid-cols-[20rem_minmax(0,1fr)]`——左栏 sticky 控件卡（`lg:sticky lg:top-16`，页头 `h-14`），右栏假浏览器预览，窄屏纵叠（DOM 序控件在前）。
- 左栏控件卡自上而下五节（共用 `Section`：标题 + 控件，`flex flex-col gap-3`）：
  - 配色：四组基色，每组 = 名称 + 色相滑杆（0–360，步进 1）+ 文本输入（接受任意 CSS 颜色，落盘规范化成 `oklch()` 字面量）——品牌色 → `colors.primary`、次要背景 → `colors.muted`、强调 → `colors.accent`、画布 → `colors.background`。只提供这四组；前景 / 按压 / 状态色族一律派生或不开放。
  - 圆角：单一基准滑杆（`--radius-md`，0–24px，步进 1px）+ 派生读数（xs / sm / lg / xl 当前值，只读）。
  - 阴影：三条滑杆——模糊 blur（0–24px）、不透明度 alpha（0–20%）、y 偏移 offsetY（0–8px）。
  - 字体：两个下拉——`--font-sans` 与 `--font-mono`，候选为该槽出厂栈 + 系统栈组合（Inter / system-ui、Segoe UI / Helvetica Neue、Gill Sans、Georgia 衬线、ui-monospace / Consolas 等，示例值）；不加载字体文件，只引用系统可用字体。
  - 操作：「重置」/ `Reset`（outline，删快照 → 应用出厂身份 → 控件回填）与「导出 CSS」/ `Export CSS`（primary，生成当前风格分发快照写剪贴板 + 轻提示）。重置是出厂身份的唯一找回入口。
- 保存行为：任何控件变更 → 引擎即时派生并应用（防抖 ~100ms）→ 防抖写 `custom-style`；无显式「保存」按钮。控件值永远回填自快照（不读运行期令牌）。
- 右栏假浏览器壳：`cardClasses` 做壳根；chrome 条（三圆点装饰 + 地址样文本「litefy.top — 每个组件，都用您的主题」/ `litefy.top — every component, your theme`，底色 `bg-muted`、圆点读 `destructive` / `warning` / `success`）+ 预览画布；画布内四张预览卡（本车道皮肤 `Card`）2 列网格（`sm:` 以下 1 列）：操作（三枚 Button + chip 三档 + Badge）、表单（Input + Checkbox + Switch + 整宽 Button）、每周活跃（五根柱读五枚语义令牌）、团队（Avatar 叠放 + 在线文案）。预览随覆盖层即时重绘；`LiveSwatches`（令牌读数 chips）保留在控件卡底部。
- 预览底部一行「浏览组件」链接 → `/{lang}`（默认车道无 showcase，入口让位给首页的风格引导卡）。
- 打开编辑器时起点永远是自定义槽当前快照；不做「以当前预设为底拷贝起步」。
- 不设紧凑布局切换、不改 `--spacing`：4px 栅格全端恒定。
- 文案随 `lang`，LABELS 内置视图文件；不预渲染，走 SPA 回退；车道完整性门禁把本页纳入四道页面族。
