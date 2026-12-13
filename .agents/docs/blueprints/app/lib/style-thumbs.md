# 车道缩略图（app/lib/style-thumbs.ts）

做什么：三预设车道各一张静态缩略图（webp 静态 import）成 `STYLE_THUMBS` 表——预设展示卡与首页风格画廊共用；custom 槽无车道截图。

## 步骤

1. 表键与车道 slug 对齐（neo-brutalist / neon-gradient / flat-minimal）；缩略图是构建期资产 import，不运行时取。