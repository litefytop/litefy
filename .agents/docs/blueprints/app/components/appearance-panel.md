# 风格与外观面板（app/components/appearance-panel.tsx）

做什么：风格与外观面板——Popover（皮肤 `Popover`，`useSiteSkin` 注入），触发钮是 `SwatchBook` 图标 + `data-pure-icon`，trigger 类 `size-control justify-center`（外层 `className` 并入），`aria-label` / `title` =「风格与外观」/ `Style & appearance`；受控 `open` / `onOpenChange`。

## 组合

- [scheme-duration](../ui/utils/scheme-duration.md) — 使用其 `getSchemeDurationMs`
- [style-switch-overlay](./style-switch-overlay.md) — 使用其 `StyleSwitchOverlay`
- [use-motion-preference](../ui/utils/use-motion-preference.md) — 使用其 `useMotionPreference`、`MotionMode`
- [use-theme](../ui/utils/use-theme.md) — 使用其 `useTheme`、`ThemeMode`

## 步骤

- 全站唯一的风格与偏好入口：Popover（皮肤 `Popover`，`useSiteSkin` 注入），触发钮是 `SwatchBook` 图标 + `data-pure-icon`，trigger 类 `size-control justify-center`（外层 `className` 并入），`aria-label` / `title` =「风格与外观」/ `Style & appearance`；受控 `open` / `onOpenChange`。面板宽 `w-64`（16rem = 256px，取最小手机屏 320px 的 80%，窄屏不顶满屏幕）、高封顶 `max-h-[32rem]`（`max-w-[calc(100vw_-_2rem)]`）——皮肤默认 `max-h-96` 装不下四节，本面板显式抬到 32rem，四节一次放完、面板整体不滚。内容 `flex flex-col gap-4 p-3`（面板收窄后内边距同步从 `p-4` 收到 12px，给行内控件让出宽度）。
- 三处挂载点共用本组件，每处只一枚触发器：`docs-shell` 的 `ShellHeader`（顶栏右侧，语言切换之前）、`docs-shell` 的 `SidebarFooter`（图标钮，与语言切换、GitHub 并排）、三条预设 showcase 的页头（原风格按钮与齿轮钮的位置收成一枚）。旧的独立风格切换件已不存在。
- 节顺序固定四节，不换位：主题 → 动效 → 风格 → 编辑自定义风格。偏好两行在上（打开即可改），风格切换与编辑器入口在下（用户定 2026-12-06；纹理行 2026-12-07 加入、同日整体撤销——文档画布底纹机制连同其偏好开关一并删除，面板不再有纹理行）。**节与节之间只用 `gap-4` 分隔，不画分隔线**（用户定 2026-12-06：动效与风格之间不要下划线）。
- 主题行：单行两端对齐——label「主题」/ `Theme`（纯文字，无图标）贴行首，`SegmentGroup`（自动 / 浅色 / 深色，en `Auto` / `Light` / `Dark`）贴行末（行 `justify-between gap-1`，两侧各归一边、不居中）；段组保持皮肤默认的等分列（每列必须等宽，用户定 2026-12-06），三段文案同为两字、中文等分后不压字；右缘与面板内容右缘齐平，两行右缘因此对齐。读写 `useTheme()`。
- 动效行：单行两端对齐——label「动效」/ `Motion`（纯文字，无图标）贴行首，`SegmentGroup`（自动 / 开启 / 关闭，en `Auto` / `On` / `Off`；开启对应 `full`、关闭对应 `reduce`）贴行末，行类与段组同上；读写 `useMotionPreference()`。
- 风格节（节标题「风格」/ `Styles`，`text-label control-label`）用皮肤 `ListBox`：`bare`（无内框、无阴影、无圆角——视口只取滚动半 `listBoxViewportClasses`，用户定 2026-12-06）、`size="xl"`（视口 `w-full` 顶满面板内容宽）、`items` = `STYLE_TEMPLATES` 顺序、自定义第一行。行是**无圆角的整条**（实测 `border-radius: 0`），只靠皮肤的发丝 `border-b-hair` 分隔成轨（风格切换必须走 `ListBox`，禁自拼圆角按钮行）。`className="max-h-56"`：预设继续增加时只让风格列表内部滚动，面板其余部分不动。
- 行内容：名称占满剩余宽（`flex-1`、截断）在前，四格身份色板**贴行末**依次展开（`StyleSwatch`，见末条），四组色格因此在各行对齐；当前风格名 `font-strong`。**不再有「默认」角标**（用户定 2026-12-06：风格选项里去掉默认说明）。高亮由 `ListBox` 的 `data-highlighted` 表达（皮肤：文字读 `primary`、不铺底），打开面板时高亮落在当前风格（`highlight` 本地状态，`onOpenChange` 时重置为当前索引）。
- 点击行为：`onSelect` = 预设行关面板 → `toStylePath` 路由导航（`StyleSwitchOverlay` 照播）；自定义行关面板 → `toStylePath` 切到自定义槽对应页（showcase 页上即 `/{lang}/showcase/custom`）；点击当前行只关面板。**自定义行全站可点，不再有任何禁用分支**（用户定 2026-12-11：编辑器迁入 `/{lang}/showcase/custom` 后，预设 showcase 上选自定义有处可去——原 `SHOWCASE_PATH` / `customLocked` / `isItemDisabled` 禁用机制整体删除）。
- 编辑行：整宽 outline `Link`「编辑自定义风格」/ `Edit custom style` + `Palette` 图标（`size-4`），href 由 `editorHref(lang)` 给出 = `/{lang}/showcase/custom`——编辑器即默认车道 showcase 页，任何车道上的入口都指向无前缀路径。
- 切换反馈：`StyleSwitchOverlay` 与「等样式表加载完再收遮罩」的反馈逻辑内联在本组件（`useStyleSwitchFeedback`，`--duration-md` 为最短展示时长，stylesheet 等待上限 2s、硬超时 5s）。点击后组件随路由卸载，面板自然收起。
- 图标契约：`SwatchBook` 只属触发钮，`Palette` 只属编辑行；两条偏好行不带图标（用户定 2026-12-06：去掉行首 ☀ / ✦），同一图标不在两处重复。
- 文案随 `lang`（`zh` / `en`），LABELS 内置在组件文件；不持久化自身状态，全部落在 `useTheme`、`useMotionPreference`、路由与 `custom-style` 快照。
- 四格色板 `components/style-swatch.tsx`：横排四枚 `size-4` 方格（品牌 → 强调 → 画布 → 次要背景，顺序同 `identity` 字段），每枚 `border-hair border-border`、直角、无间距之外的装饰，整体 `gap-1`。颜色一律字面量：预设取 `StyleTemplate.identity`（逐案抄录自己车道的字面），自定义槽不抄字面量——identity 直接读引擎出厂快照（单一权威律，源头 `app/ui/schemes/minimal/index.css`，经 sync 脚本生成，用户定 2026-12-11），运行期经 `useSyncExternalStore`（`getSnapshotCached` / `subscribeSnapshot`）取当前快照——服务端渲染出厂字面量、水合后换成快照色。**不再用四色象限拼块**（用户定 2026-12-06：直接在后部依次展开成色板格子）。
