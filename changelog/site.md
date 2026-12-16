# 站点日志

只记文档站自身的变更：页面、路由、壳层、导航、站点样式与构建接线。组件与方案源码归组件日志 `changelog/ui.md`，CLI 归 `changelog/cli.md`，施工前的目标态归 `.agents/blueprints/`。最新在最上，按日期小节，只写已经做完的事，不写计划与待办。跨年后把旧年小节原样移入 `changelog/site/<year>.md`，只迁不删；不按文件个数轮替。

## 2026-12-16

- DataTable「自组装筛选条」demo 改单行制（用户定 2026-12-16）：原先逐枚举字段摆 `+ 字段` 钮、条件 chips 随手换行，字段一多工具栏就破行且观感零散；改为枚举候选收进单个 `Filters` 钮（面板内分字段勾选，钮上带已选字段计数），已落条件以紧凑 chips 呈现、放不下横向滚动，整条永不换行；窄屏整条仍落到 View 下方左对齐，条内保持单行。
- 同条目补顺序约束（用户定 2026-12-16：筛选条件在前，列选择器和高级选项是一起落在右段）：条件区改挂 DataTable 新增的 `toolbarLead` 前置槽（透传节点槽，不发筛选逻辑——自组装不作为自带模式、不给统一规范，消费方按需自己组装或改用内置面板，demo 只示范可行性），列显隐钮与高级筛选 `FilterCombobox` 同归 `toolbarExtra` 右段；骨架随组件日志 0.16.0 同批改两段制。枚举列排序面板的升序 / 降序快捷钮改走 `sortButton` 槽（标准 44px 命中区），不再借列头 24px icon 钮串。
- 文档站表格文档补虚拟滚动尺寸口径（用户定 2026-12-16）：Table / DataTable API 表新增 `bodyHeight`（表体滚动视口高度，虚拟可见行数按它除以行高取）；枚举排序面板的升序 / 降序快捷钮改为只切方向、保留拖拽自定义顺序。双语同步白名单移出 `component/data-table` 与 `component/table`（英文发版前补齐）。
- 自组装筛选条 demo 整体删除（用户定 2026-12-16）：`app/demos/data-table/filter-bar.tsx` 与双语文档用法小节、冒烟测试引用一并移除，随批撤销骨架的 `toolbarLead` 槽——自组装筛选不作为自带能力、不给统一规范，消费方确需时用公开件自行拼装；保留 `sortButton` 槽（44px 命中区）、升序 / 降序保留拖拽顺序与 `bodyHeight` 三项修正。
- CLI 技能补表格工具栏用法（用户定 2026-12-16）：`references/data.md` DataTable 节写明工具栏筛选控件一行制、溢出横向滚动不换行（多行会吃掉表格内容高度），并去掉手拼筛选条的广告位。
- 枚举排序面板快捷钮语义改定（用户定 2026-12-16，替代同日早先「只切方向」口径）：升序 / 降序直接重排拖拽面板——序列列表按字典序排成正序 / 倒序并落为自定义序列，面板所见即所排。
- 双语同步清零（2026-12-16）：补齐 `component/select`、`component/dropdown-select`、`component/data-table`、`component/table`、`utility/paper` 五篇英文版（面板底部提示行与 `list` / `footer` 槽、`matchTriggerWidth`、`bodyHeight`、`paper-mono` 黑白口径）；`component/listbox`、`component/check-list-box` 中英同步落焦默认高亮与 `group/check` 指示器口径；五篇回归 `content/docs/sync.json` 白名单。

## 2026-12-15

- 站内图标面随组件 0.13.0 迁移（用户定 2026-12-15）：35 个字形从 `app/ui/components/` 迁到 `app/ui/icons/`，改为逐文件引入并删除旧桶 `icons.tsx`；全站组件的图标引入改为 `../icons/icon-*` 相对路径，三库（lucide / tabler / phosphor）对等，站点演示桶只住 `packages/cli/adapters/glyphs/<lib>/`。构建接线新增 `scripts/icon-map.json`（字形正本）与 `scripts/gen-icon-glyphs.mjs`（三库成品生成，prebuild 带 `--check` 门禁），`check-icon-adapters.mjs` 重写为清单 / 导出名 / 桶键序三重比对；`copy-registry.js` 把三库条目并入分发 registry。
- 图标适配器演练页（icon-adapter-playground）按新契约改写：字形网格改从 `app/ui/icons` 逐文件取，演示桶改用三库分目录。

- 部署链路换主源（用户定 2026-12-14）：GitHub 直推 + Cloudflare 自动部署接管——删除 `scripts/deploy-pages.mjs` 的 deploy hook 触发链路与 `deploy:pages` 脚本、`.github/workflows/main.yaml` 的每日 Gitee 同步（直推后同步会把 GitHub 重置回 Gitee 旧状态），本地移除 Gitee remote、远程改走 SSH 443。发布闸门落在 build：攒批未清零（如英文翻译欠账）时门禁报错拦下部署、半成品不上线，真正发布先清零攒批、`pnpm build` 通过再推；闸门说明同步进根 `AGENTS.md`「命令」节、`delivery` 技能与 `docs-writing` 验收细则。

- 模板库换血设置类篇目（用户定 2026-12-14 取消「弹窗不设页面模板」）：删除「风格与外观面板」（appearance-panel），新增「弹窗设置」（settings-dialog）——参考桌面应用设置弹窗的静态打开态，压暗遮罩叠在占位应用页上，面板内 Tabs `orientation="vertical"` 作左侧分节栏、右侧分组偏好行混排分段 / 下拉 / 开关，接 useTheme / useMotionPreference 真实读写；demo 只引 react / `@/ui*` / `@/components/icons`，恢复进 CLI 注册表。篇目登记进 `app/lib/templates.ts`，篇目行同步 `ui-docs/references/demo-templates.md`，CLI 技能 `usage.md` 弹窗位次条款与 `references/templates.md` 条目同步改写。
- 模板库新增「应用壳」（app-shell，layout 类）：常驻侧栏壳——`Sidebar` 皮肤作侧栏容器，品牌块 + `Tree` 纵向导航 + 尾部用户信息块（`Avatar` + 名称邮箱 + `DropdownMenu` 下拉，`data-variant="text"` 全宽触发），右接内容面板；窄屏侧栏整体收起，顶栏头像以 pure-icon 触发同款菜单。篇目登记进 `app/lib/templates.ts`，篇目行同步 `ui-docs/references/demo-templates.md`。
- 风格弹层的编辑入口移到行尾动作位（用户定 2026-12-14）：原先压在风格列表下方的整宽按钮会被读成风格区的通用操作、暗示预设也能编辑，现就近挂回「自定义」可编辑行的 trailing edge，仅可编辑行带图标；行是 `role="option"` 的可点项，入口挡住 click 与 Enter/Space 的冒泡，方向键导航不挡。

## 2026-12-13

- 组件与纯样式类页面去掉用法正文：`content/docs/component` 与 `content/docs/utility` 只剩安装、demo、参考表（API / 键盘 / 数据属性 / 类名）与指针说明，用法解释统一改由随 CLI 分发的技能 `references/` 承载；图表族的页首概述段一并删除，`chart-legend` 的色块形状与 `data-hidden` 说明并入 `references/charts.md`。agents 页补上通用安装器写法（`npx skills add …/tree/main/packages/cli/skill`），与 CLI 装法落到同一目录。
- 主题编辑器的圆角四档对齐 0 / 6 / 12 / 18px（写 `--radius-md`），出厂与「重置」落到「中」12px；此前 18px 出厂被读成「大」。
- minimal 方案阶梯随派生律收为 xs / sm / md / lg / xl = 4 / 8 / 12 / 16 / 24，工厂快照与首屏脚本回退同步重新生成。
- 文档站 agents 页的更新条目直链改指 `/r/changelog/ui.md`（组件日志），随日志分轨一起调整。
