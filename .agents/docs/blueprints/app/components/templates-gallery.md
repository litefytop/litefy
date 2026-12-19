# 模板画廊（app/components/templates-gallery.tsx）

做什么：模板章节画廊页的业务组件——页头 + 分类 chips + 卡片网格（astryx templates 同款），卡点进全宽模板框；由 docs-view 特判挂载（宽度不受限，不走正文 article 列）。

## 组合

- [demo-fit-box](./demo-fit-box.md) — 使用其 `DemoFitBox`

## 步骤

- 分类筛选：chips 读 `TEMPLATE_CATEGORIES`（全部 + 八类），点选把 `category` 写入查询参数；卡片是否显示由 `TEMPLATE_COPY[slug].category` 决定；进入详情的链接带上同一参数，详情页返回时恢复同一分类。