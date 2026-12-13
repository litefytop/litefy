# 404 兜底页（app/components/bare-not-found.tsx）

做什么：样式模板不存在的 404 兜底页——极简裸布局（headline 404 + 说明一句 + 返回文档链接），供路由 lane 匹配失败时渲染；不做方案换肤，只经站点皮肤上下文取按钮外观。

## 组合

- [site-skin](./site-skin.md) — 使用其 `useSiteSkin`（`buttonVariants.outline`）

## 步骤

- 页面结构：`min-h-screen` 的 muted 外框 + 居中 main（`flex flex-col items-center justify-center gap-4`），404 用 `typo-headline`，说明与返回链接居中——返回链接 `to="/"` 用 outline 变体串整串穿戴（裸 `<a>` 口径）。
- 边界：不做 lane 皮肤适配（皮肤上下文缺省时由 useSiteSkin 抛错暴露宿主装配缺失）；不注册其它 meta。