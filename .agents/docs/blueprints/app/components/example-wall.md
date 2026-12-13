# 示例墙（app/components/example-wall.tsx）

做什么：示例墙——数据源是当前皮肤的 `demoModules`（`app/demos/**`）：每个目录只消费 `basic.tsx`，按 demo 目录名松散匹配文档 slug，并解析其所属 section——glob `content/docs/**/*.mdx` 建 looseName→{section, slug} 映射（component / utility / utils 各段一并收录），标题取对应段 `_meta.ts`（eager glob `content/docs/*/_meta.ts`）的 `displayName`；typography / kbd 文档在 utility 段，按段解析才能取对标题与路由。

## 组合

- [demo-fit-box](./demo-fit-box.md) — 使用其 `DemoFitBox`

## 步骤

- 数据源是当前皮肤的 `demoModules`（`app/demos/**`）：每个目录只消费 `basic.tsx`，按 demo 目录名松散匹配文档 slug，并解析其所属 section——glob `content/docs/**/*.mdx` 建 looseName→{section, slug} 映射（component / utility / utils 各段一并收录），标题取对应段 `_meta.ts`（eager glob `content/docs/*/_meta.ts`）的 `displayName`；typography / kbd 文档在 utility 段，按段解析才能取对标题与路由。
- 新件标记：卡头标题后缀一枚「New / 新增」小标，命中与否读生成数据 `newSlugs`（`app/generated/page-trees.ts` 的第二份导出，键 `section/slug`，派生规则见 `content/component-nav.md`）——标题文本与侧栏同源、同一条件在两处同时标；小标 `chip border border-border bg-background text-foreground shrink-0`（chip 的默认 surface 档，颜色由消费方给；边框显式写 `border border-border`——chip 自带的边框宽度读 `--border-width-control`，minimal 该值为 0，小标与卡面同色时会退化成纯文字，显式 1px 让四案都读得出边界；不为小标另铺次要背景，也不在没有次要背景的地方读 `muted-foreground`），标题文本进省略区、小标不缩；标记不改变卡片尺寸、不参与 `DemoFitBox` 测量，也不影响排序与加载分页。
- 分组展示（用户定 2026-12-11）：墙按文档段分组，纯样式组件（utility 段）与普通组件（component 段）不混排——段序读 `content/docs/_meta.ts`（再挂一个 eager glob，段级 `_meta.ts` 的键序即侧栏段序），只渲染当前墙内出现的段；段内项保持 demo 目录名字母序。每组前置段标题（`h2` 与文档标题同源排版），段名取段级 `_meta.ts` 的 `displayName`（en/zh 按 locale 取）；无文档落段的 demo 维持回退 component，进组件组。渲染仍是单条扁平有序列表（utility 组项在前、component 组项在后拼接），组标题只在组首项前插入一行，网格、`useLoadMore`（总量为全墙项数）与近 viewport 懒挂载逻辑不变。
- 不进墙的项：`use-*` 目录，以及无固定可视形态的虚拟滚动、拖拽、分页、远程分页、主题类 demo。
- 性能约束：示例卡近 viewport 懒挂载——布局用逐行网格 + `useLoadMore`：`[grid-template-columns:repeat(auto-fill,minmax(min(100%,20rem),1fr))]`（用户定 2026-12-07：自动网格——卡片最小宽 20rem，容器放得下几列摆几列，随宽度连续增减）与 `gap-4` 负责列宽下限和间距，卡片从左到右、从上到下填充，不足一行时只在末尾留空；不读取卡片高度、不做列分配。卡片进入近 viewport 才 `React.lazy` 挂载，同一 loader 复用缓存，挂载前显示骨架占位。加载哨兵以就近的 `[data-scroll-root]` 为观察根——哨兵处在滚动容器底部内边距之外，视口根的 `rootMargin` 穿不透滚动容器的裁剪，必须以滚动容器为根才能命中。
- 墙头标题即页题：en `Overview` / zh `总览`，`typo-h1` 与文档页 h1 同源；副句一行说明出处与用法。
- 卡片不设 `overflow-hidden`（它会裁掉标题链接的焦点环）：圆角经 `rounded-t-[inherit]` / `rounded-b-[inherit]` 继承卡片半径，demo 区负责内容滚动与裁剪。
- demo 预览区固定 `h-64` 且整体挂 `inert`（用户定 2026-11-29：缩略不可交互不可聚焦，观感同图片，不挂禁用样式，与模板缩略同法）；内部挂共享缩放盒 `DemoFitBox`（蓝图见 `.agents/docs/blueprints/app/components/demo-fit-box.md`）：分档位缩放（用户定 2026-11-29）——每卡按自身自然尺寸向下取档（阶梯 `[1, 0.75, 0.5, 0.35, 0.25]`，经验规则），小组件小缩、大组件大缩，同档同倍数；档位与其它卡无关，滚动加载不触发已渲染卡重排，一卡只缩一次；加载占位骨架不进缩放盒、原尺寸直渲，真示例挂载后一次性定档。逐行网格不读取卡片高度、不参与缩放计算，两类测量互不依赖。`WallCard` 是墙的内部结构，不单独成组件。
- 整卡单一链接（stretched link，用户定 2026-12-01）：demo 区 `inert` 后卡片观感同图片，可点范围必须是整卡而非只有头部——卡片 `relative` + `group`，标题 Link 以 `after:absolute after:inset-0` 拉伸覆盖全卡，`inert` 的 demo 区不参与命中测试、点击透传到链接，点卡片任意处（含预览区）即进文档；hover 阴影与箭头显隐挂卡片级 `group-hover`，头部不再单独设 hover 背景与文字色；键盘焦点环随标题文本样式保留（焦点时箭头也显）。文案同步为「点击卡片查看完整文档 / Click a card to open its documentation」。
- 卡片链接指向 `/{locale}/docs/${section}/${slug}`（section 按 slug 所属文档段解析，component / utility 等），经 `toSchemeHref` 保留当前皮肤车道。
- 根容器 `flex flex-col gap-6 w-full max-w-288 mx-auto`：水平居中随行宽自答，上边距由宿主页面承担。
- 使用场景与页面编排见 `.agents/docs/blueprints/content/docs/overview.md`。
