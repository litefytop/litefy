# 首页 showcase 卡（app/components/showcase-card.tsx）

做什么：首页 showcase 卡——首页 hero 右栏的车道入口卡，整卡 `CardLink` 链向本车道 showcase 页；三条预设车道各一张（落位见 `.agents/docs/blueprints/app/routes/home.md`），缩略图正本住 `lib/style-thumbs.ts` 的 `STYLE_THUMBS`。

## 步骤

- 层：界面域·交互件——首页 hero 右栏的车道入口卡，整卡 `CardLink` 链向本车道 showcase 页；三条预设车道各一张（落位见 `.agents/docs/blueprints/app/routes/home.md`），缩略图正本住 `lib/style-thumbs.ts` 的 `STYLE_THUMBS`。
- 结构：2:1 车道缩略图（`STYLE_THUMBS[tpl.slug]`，`aspect-[2/1]`）+ 方案名行（zh 下另附英文名灰色副签）+ 一句话描述（`line-clamp-3` 占三行高度）+ 标签 chips（共享 `chip` 类 + surface 配色 `bg-background text-foreground`，标签取 `tpl.tags`）+ 「进入全屏示例」尾行（箭头随 `group-hover` 右上位移）。
- 双语（`.agents/docs/blueprints/app/lib/i18n.md` 第 8 条）：固定文案住文件开头 `content` 字典 `content[lang]`；方案名、描述、标签、缩略 alt 的语种取值一律按归一 `lang` 索引——`tpl.name[lang]` / `tpl.desc[lang]` / `tpl.tags[lang]`，alt 由方案名拼字典里的预览后缀（zh「方案预览」/ en「 style preview」），不写 `lang === "zh" ? …zh : …en` 三元；zh 下附英文名副签是逻辑值，保持 `lang === "zh" &&` 条件渲染。
