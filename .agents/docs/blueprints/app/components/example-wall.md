# 示例墙（app/components/example-wall.tsx）

做什么：示例墙——数据源是当前皮肤的 `demoModules`（`app/demos/**`）：每个目录只消费 `basic.tsx`，按 demo 目录名松散匹配文档 slug，并解析所属 section——glob `content/docs/**/*.mdx` 建 looseName→{section, slug} 映射（component / utility / utils 各段一并收录），标题取对应段 `_meta.ts`（eager glob `content/docs/*/_meta.ts`）的 `displayName`；typography / kbd 文档在 utility 段，按段解析才能取对标题与路由。

## 组合

- [demo-fit-box](./demo-fit-box.md) — 使用其 `DemoFitBox`

## 步骤

- 数据源：同「做什么」。
- 新件标记：卡头标题后缀「New / 新增」小标，命中与否读生成数据 `newSlugs`（`app/generated/page-trees.ts` 第二份导出，键 `section/slug`，派生规则见 `content/component-nav.md`）——标题文本与侧栏同源、同条件两处同标；小标 `chip border border-border bg-background text-foreground shrink-0`（显式 1px 边框，minimal 的 `--border-width-control` 为 0 仍可读；不另铺次要背景），标题文本进省略区、小标不缩；不改变卡片尺寸、不参与 `DemoFitBox` 测量、不影响排序与加载分页。
- 分组展示：墙按文档段分组，utility 段与 component 段不混排——段序读 `content/docs/_meta.ts`（eager glob，键序即侧栏段序），只渲染墙内出现的段；段内按 demo 目录名字母序。每组前置段标题（`h2` 与文档标题同源排版），段名取段级 `_meta.ts` 的 `displayName`（en/zh 按 locale）；无文档落段的 demo 回退 component。扁平有序列表（utility 项在前、component 在后拼接），组标题只在组首项前插入一行，网格、`useLoadMore` 与懒挂载逻辑不变。
- 不进墙的项：`use-*` 目录，以及无固定可视形态的虚拟滚动、拖拽、分页、远程分页、主题类 demo。
- 性能约束：示例卡近 viewport 懒挂载——逐行网格 + `useLoadMore`：`[grid-template-columns:repeat(auto-fill,minmax(min(100%,20rem),1fr))]` 与 `gap-4`，卡片从左到右、从上到下填充；不读取卡片高度、不做列分配。卡片进入近 viewport 才 `React.lazy` 挂载，同一 loader 复用缓存，挂载前显示骨架占位。加载哨兵以就近的 `[data-scroll-root]` 为观察根（视口根 `rootMargin` 穿不透滚动容器裁剪）。
- 墙头标题即页题：en `Overview` / zh `总览`，`typo-h1`；副句一行说明出处与用法。
- 卡片不设 `overflow-hidden`（会裁焦点环）：圆角经 `rounded-t-[inherit]` / `rounded-b-[inherit]` 继承卡片半径，demo 区负责内容滚动与裁剪。
- demo 预览区固定 `h-64` 且整体挂 `inert`（缩略不可交互不可聚焦，不挂禁用样式）；内部挂共享缩放盒 `DemoFitBox`（见 `demo-fit-box.md`）：分档位缩放——每卡按自身自然尺寸向下取档（阶梯 `[1, 0.75, 0.5, 0.35, 0.25]`），档位与其它卡无关，一卡只缩一次；加载占位骨架不进缩放盒、原尺寸直渲，真示例挂载后一次性定档。`WallCard` 是墙的内部结构，不单独成组件。
- 整卡单一链接（stretched link）：卡片 `relative` + `group`，标题 Link 以 `after:absolute after:inset-0` 拉伸覆盖全卡，`inert` 的 demo 区点击透传到链接；hover 阴影与箭头显隐挂卡片级 `group-hover`，头部不单独设 hover 背景与文字色；键盘焦点环随标题文本保留。文案：「点击卡片查看完整文档 / Click a card to open its documentation」。
- 卡片链接指向 `/{locale}/docs/${section}/${slug}`（section 按 slug 所属文档段解析），经 `toSchemeHref` 保留当前皮肤车道。
- 根容器 `flex flex-col gap-6 w-full max-w-288 mx-auto`：水平居中，上边距由宿主页面承担。
- 使用场景与页面编排见 `content/docs/overview.md`。