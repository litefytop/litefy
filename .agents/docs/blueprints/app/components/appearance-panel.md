# 风格与外观面板（app/components/appearance-panel.tsx）

做什么：风格与外观面板——Popover（皮肤 `Popover`，`useSiteSkin` 注入），触发钮是 `SwatchBook` 图标 + `data-pure-icon`，trigger 类 `size-control justify-center`（外层 `className` 并入），`aria-label` / `title` =「风格与外观」/ `Style & appearance`；受控 `open` / `onOpenChange`。

## 组合

- [scheme-duration](../ui/utils/scheme-duration.md) — 使用其 `getSchemeDurationMs`
- [style-switch-overlay](./style-switch-overlay.md) — 使用其 `StyleSwitchOverlay`
- [use-motion-preference](../ui/utils/use-motion-preference.md) — 使用其 `useMotionPreference`、`MotionMode`
- [use-theme](../ui/utils/use-theme.md) — 使用其 `useTheme`、`ThemeMode`

## 步骤

- 全站唯一的风格与偏好入口；三处挂载点共用本组件，每处只一枚触发器：`docs-shell` 的 `ShellHeader`（顶栏右侧，语言切换之前）、`docs-shell` 的 `SidebarFooter`（图标钮，与语言切换、GitHub 并排）、三条预设 showcase 的页头。
- 面板宽 `w-64`（16rem），高封顶 `max-h-[32rem]`（`max-w-[calc(100vw_-_2rem)]`）——覆盖皮肤默认 `max-h-96`，四节一次放完、面板整体不滚；内容 `flex flex-col gap-4 p-3`。
- 节顺序固定四节：主题 → 动效 → 风格 → 编辑自定义风格。节与节之间只用 `gap-4` 分隔，不画分隔线。无纹理行。
- 主题行：单行两端对齐——label「主题」/ `Theme`（纯文字，无图标）贴行首，`SegmentGroup`（自动 / 浅色 / 深色，en `Auto` / `Light` / `Dark`）贴行末（行 `justify-between gap-1`）；段组保持皮肤默认等分列；读写 `useTheme()`。
- 动效行：同上——label「动效」/ `Motion`，`SegmentGroup`（自动 / 开启 / 关闭，en `Auto` / `On` / `Off`；开启 = `full`、关闭 = `reduce`）；读写 `useMotionPreference()`。
- 风格节（节标题「风格」/ `Styles`，`text-label font-label tracking-label case-label`）用皮肤 `ListBox`：`bare`、`size="xl"`（视口 `w-full`）、`items` = `STYLE_TEMPLATES` 顺序、自定义第一行。行是无圆角的整条，靠皮肤发丝 `border-b-hair` 分隔（禁自拼圆角按钮行）。`className="max-h-56"` 让风格列表内部滚动。
- 行内容：名称 `flex-1` 截断在前，四格身份色板 `StyleSwatch` 贴行末依次展开；当前风格名 `font-strong`；无「默认」角标。高亮由 `ListBox` 的 `data-highlighted` 表达（文字 `primary`、不铺底），打开面板时高亮落在当前风格（`highlight` 本地状态，`onOpenChange` 重置为当前索引）。
- 点击行为：`onSelect` = 预设行关面板 → `toStylePath` 路由导航（`StyleSwitchOverlay` 照播）；自定义行关面板 → `toStylePath` 切到自定义槽页（showcase 页上即 `/{lang}/showcase/custom`）；点击当前行只关面板。自定义行全站可点，无禁用分支。
- 编辑行：整宽 outline `Link`「编辑自定义风格」/ `Edit custom style` + `Palette` 图标（`size-4`），href 由 `editorHref(lang)` 给出 = `/{lang}/showcase/custom`。
- 切换反馈：`StyleSwitchOverlay` 与等样式表加载的反馈逻辑内联（`useStyleSwitchFeedback`：`--duration-md` 为最短展示时长，stylesheet 等待上限 2s、硬超时 5s）。点击后组件随路由卸载，面板自然收起。
- 图标契约：`SwatchBook` 只属触发钮，`Palette` 只属编辑行；两条偏好行不带图标。
- 文案随 `lang`（`zh` / `en`），`LABELS` 内置组件文件；不持久化自身状态，全部落 `useTheme`、`useMotionPreference`、路由与 `custom-style` 快照。
- 四格色板 `components/style-swatch.tsx`：横排四枚 `size-4` 方格（品牌 → 强调 → 画布 → 次要背景，顺序同 `identity`），每枚 `border-hair border-border`、直角，整体 `gap-1`。预设取生成的 `StyleTemplate.identity` 日 / 夜两档（源头四案 `design.md` YAML，经 `scheme-identities.gen.ts` 生成），随主题切档；自定义槽读引擎快照对应档（源头 `app/ui/schemes/minimal/index.css`，经 sync 脚本生成），运行期经 `useSyncExternalStore`（`getSnapshotCached` / `subscribeSnapshot`）取当前快照——SSR 出厂字面量、水合后换快照色。