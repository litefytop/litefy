# 外观与动效面板（app/components/appearance-panel.tsx）

- 单一下拉菜单（皮肤 `DropdownMenu`，`useSiteSkin` 注入），由页脚/顶栏的 44×44 图标按钮打开；不再是 Popover 面板、不用 `SegmentGroup`（用户定 2026-12-06：面板改菜单、segment 取消）。
- 风格不进菜单：独立 `StyleSelect`（app/components/style-select.tsx，Select 下拉）挂在侧栏页脚与顶栏、`AppearancePanel` 旁；切换走 `toStylePath` 并保留滚动位置，加载反馈由 `StyleSwitchOverlay` 承担。
- 菜单两组、顺序固定（`MenuGroupConfig`，组标签即组名）：主题（跟随系统 / 浅色模式 / 深色模式）、动效（跟随系统 / 开启 / 关闭——开启对应 `full`、关闭对应 `reduce`，底层 `MotionMode` 不变）。颜色选择全部移出菜单、只在主题编辑器页承载。
- 主题读写 `useTheme()`，动效读写 `useMotionPreference()`；保持两者现有默认值，不因菜单改变首次访问的状态。当前选中项带 `Check` 图标（`size-4`）并挂 `font-strong`，同 `StyleMenu` 的勾选形；菜单项点击即改值并自动收起菜单（`DropdownMenu` onSelect 后关面板）。
- 菜单尾部第三组单项「主题编辑器」（`zh` / `en` 随 lang）是菜单内唯一的配色入口：`onClick` 经 `useNavigate` 跳 `toSchemeHref(pathname, \`/${lang}/tools/appearance\`)`；不在这里堆色板、不嵌浮层。跳转不打断已有档位：存储键由 `RampSync` 在导航后重放。
- 触发器有 `aria-label` / `title`（`外观与动效` / `Appearance and motion`），`data-pure-icon` 方盒；菜单宽度用皮肤默认 `w-48`，不自写面板样式。文案随 `lang`（`zh` / `en`）；不持久化自己的状态，全部落在 `useTheme`、`useMotionPreference`、路由与调色板存储。
