# 水合占位屏（app/components/hydrate-fallback.tsx）

做什么：SSR 水合前的文档页骨架屏——header、侧栏树、正文与卡片的纯静态占位（`bg-skeleton` 圆角条块 + 共享 `skeleton` utility 脉冲），零状态零依赖的叶子件。

## 步骤

- 布局对齐真实文档页：`max-w-320` 容器内 header（logo 位 + 两枚钮位）与 `md:grid-cols-4`（侧栏 1 列 + 正文 3 列）骨架，占位条块宽度递减模拟文字行。
- 动效：pulse 统一挂 `motion-safe:` 前缀，跟随系统减弱动效设置。
- 边界：不取站点皮肤上下文（SSR 直出）、无文案无交互。