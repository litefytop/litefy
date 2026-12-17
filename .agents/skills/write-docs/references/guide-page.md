# 指南页维护链

1. 日常维护：按 `references/pages/guide.md` 修改中文与业务组件 → 同步导航 → 更新双语白名单 → 局部验证；其余问题当场修，不攒批。
2. 验收：dev 自测（布局、双语回链、控制台无报错）+ `node scripts/check-i18n-sync.mjs`。交付不跑 `pnpm build`（翻译攒批会让门禁拦 build），完整构建只在发布前跑；推送即触发 Cloudflare 自动部署，build 报错中断部署，半成品不会上线；发布 = 补齐翻译并登记白名单、`pnpm build` 通过后再推。
3. 双语白名单细则见 `write-ui-docs` 的 `references/i18n-gate.md`。
4. 交互元素放 `app/components/`，蓝图镜像在 `.agents/docs/blueprints/app/components/`；公开 hook 与组件源码走 `write-ui`，不混入文档站提示或路由。
5. 新增或删改页面与分组 → 同步对应目录 `_meta.ts`（中英标题一体）。
6. 业务层件的代码规则（文字色配对、复用律、门禁）归 `write-site-shell`；本文件只写文档页维护链。