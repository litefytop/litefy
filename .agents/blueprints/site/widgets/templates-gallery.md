# 模板画廊（app/components/templates-gallery.tsx）

- 职责：模板章节画廊页的业务组件——页头 + 分类 chips + 卡片网格（astryx templates 同款），卡点进全宽模板框；由 docs-view 特判挂载（宽度不受限，不走正文 article 列）。
- 页头：`typo-h1` 页题 + 一行 tagline，双语住组件。
- 数据源：站点皮肤 `demos` 表按 key 前缀 `templates-` 过滤；卡序、分类、标题、一句话、组成清单住共享常量 `app/lib/templates.ts`（画廊与详情页同源），按 `lang` 出中英。
- appearance-panel 的一句话文案标明它是常驻紧凑位置（顶栏/侧栏）Popover 的面板内容、不是设置页；demo 里的文档流卡片只是预览形态，避免 AI 把面板误认成设置页。
- 分类 chips：全部 + 各场景（工具 / 表格 / 列表 / 目录 / 设置 / 弹窗 / 登录），8 项用 SegmentGroup 单选（用户定 2026-12-05 撤销数量硬规则：分类切换是 tablist 场景，Segment 不限项数，见 `packages/cli/skill/usage.md` 第 17 条）；分类只切换卡片显隐——匹配的卡片显示，其余挂 `hidden` 退出网格流不占位；全部卡片保持挂载，切换零重挂载、零闪烁，demo 内部状态与动画保留。分类清单与文案正本住 `app/lib/templates.ts` 的 `TEMPLATE_CATEGORIES`，新增场景在画廊收录时同步追加一项。
- 卡片网格：`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4`；卡 = 定高 `h-56` 缩放缩略 + 文字叠加——整页 demo（`thumb: "page"`）包 `w-[64rem]` 桌面画布经 `DemoFitBox fit="fill"` 缩放，面板本体（`thumb: "panel"`）原尺寸 `max-w-full` 直渲；缩略内容整体挂 `inert`（用户定 2026-11-29：缩略不可交互不可聚焦，指针事件穿透到整卡链接，观感同图片，不挂禁用样式）；文字层 `absolute` 底部叠 `bg-background/85` 遮罩，默认透明、hover 与键盘聚焦（`group-focus-visible`）显示（用户定 2026-11-29：桌面 hover 显文字，移动端无 hover 直接点进详情）；整卡 `Link`（aria-label 取标题）进 `/{lang}/docs/templates/<slug>`，hover 动效 `hover:lift` 归组件。
- 双语（`site/shell/i18n.md` 第 8 条）：语言取路由归一成 `"zh" | "en"` 键后索引——页头固定文案住文件开头 `LABELS` 字典 `LABELS[lang]`；模板标题 / 一句话读 `TEMPLATE_COPY` 的 `copy.title[lang]` / `copy.desc[lang]`，分类 label 读 `item[lang]`；不写 `zh ? x.zh : x.en` 语言三元。
