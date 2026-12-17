# 文档侧栏（app/components/docs-sidebar.tsx）

做什么：文档侧栏——文档页左侧常驻导航，桌面固定列与窄档抽屉复用同一份面板内容。

## 组合

- [appearance-panel](./appearance-panel.md) — 使用其 `AppearancePanel`
- [docs-search](./docs-search.md) — 使用其 `DocsSearchTrigger`
- [shell-header](./shell-header.md) — 使用其 `LangSwitch`

## 步骤

- 层：界面域·壳层。
- 导出：`SidebarPanel`（header 工具区 + 搜索入口 + 树导航 + footer 工具区），供 `DocsShell` 在桌面列与移动抽屉两处挂载；`swapLocale` 留在 `shell-header.md`。
- 树数据：`toTreeItems` 把 fumadocs `page-tree` 的 `Folder / Item / Separator` 递归转成 `TreeNodeConfig[]`——folder 的 `defaultOpen` 由 `folderContains` 按当前路径命中子页决定，叶节点 href 经 `toSchemeHref` 留在当前车道；导航标题一律取树节点名。
- 新件标记：`toTreeItems` 命中节点派生字段 `isNew` 时挂 `badge`——`chip bg-background text-foreground shrink-0` 的「New / 新增」小标，排在标题文本之后、展开箭头之前；`label` 仍是纯字符串，标记只走 `badge` 槽位；侧栏面是 `bg-muted`，小标取 `bg-background` 一档；文案进 `LABELS.new`。派生规则（14 天、最多 5 个）归 `content/component-nav.md`。
- header 工具区：站点标识（logo + `appName`，链当前车道首页）、收起钮（桌面）、关闭钮（抽屉）；搜索入口 `DocsSearchTrigger` 占一行；中间列 `Tree` 随内容伸缩并独立滚动。抽屉关闭挂在 `Tree` 的 `navigate` 回调（`onClose?.()` 再导航），不在 `nav` 上监听 click。
- footer 工具区 `SidebarFooter`：外观面板、语言切换、GitHub 纯图标链接，右对齐 `gap-1`；GitHub 直挂 `data-pure-icon="true"` 与 `pure-icon` 类，禁手写 `px-0` / `aspect-square`。三控件 44×44 命中区，侧栏宽 `w-64`。
- 文案收在文件头 `LABELS`（`app/lib/i18n.md`），按 `labelsOf(locale)` 索引；语言切换往返目标 `"zh" / "en"` 不进字典。
- 壳层网格定位与抽屉断点见 `docs-shell.md`，外观面板见 `appearance-panel.md`，搜索入口见 `docs-search.md`。