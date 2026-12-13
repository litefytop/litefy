# 站点常量与共享标签字典（app/lib/shared.ts）

做什么：跨文件共享的站点常量（站点名、域名、docs 路由组、git 仓配置）与跨文件 UI 标签字典 `SHARED_LABELS`——文案一律字典（用户定 2026-12-11），禁语言三元与按语言分支的工厂。

## 步骤

1. 常量：`appName` / `siteUrl` / `docsRoute` / `docsImageRoute` / `docsContentRoute` / `gitConfig`（user/repo/branch）——站点身份单一出处，别处只引用不复制。
2. 字典：`SHARED_LABELS` 按域分组（tabsScroll、numberField、dialogClose、transferMove、chatInput），键 → `labelsOf(key, lang)` 取串，lang 非 `zh` 一律回 `en`。
3. 边界：页面级文案不进共享字典（归各页面自己的 LABELS），这里只收跨文件复用的 UI 标签。