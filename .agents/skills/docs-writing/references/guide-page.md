# 指南页维护链

1. 日常维护：按 `references/pages/guide.md` 修改中文与业务组件 → 同步导航 → 更新双语白名单 → 局部验证；其余问题当场修，不攒批。
2. 验收：dev 自测（布局、双语回链、控制台无报错）+ `node scripts/check-i18n-sync.mjs`；翻译攒批会让该门禁拦住 build，所以交付不跑 `pnpm build`，完整构建只在发布前跑。推送 GitHub 即触发 Cloudflare 自动部署，build 报错即部署中断——攒批期的推送不会把半成品发上线；发布 = 补齐翻译并登记白名单、`pnpm build` 通过后再推。
3. 双语白名单细则见 `ui-docs` 技能 `references/i18n-gate.md`（全站同一白名单机制）。
4. 交互元素放 `app/components/`，其蓝图镜像在 `.agents/docs/blueprints/app/components/`（site 域功能页与其余件的蓝图迁移中，暂存 `.agents/docs/blueprints/site/`）；公开 hook 与组件源码单独走 `ui-source` 技能，不混入文档站提示或路由。
5. 新增或删改页面与分组 → 同步对应目录 `_meta.ts`（中英标题一体）。
6. 业务层件的代码规则（文字色配对、复用律、门禁）归 `site-shell` 技能，本文件只写文档页维护链。
