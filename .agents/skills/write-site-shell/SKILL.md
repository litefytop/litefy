---
name: write-site-shell

description: 写或改 Litefy 站点业务层（外壳、页面与样式入口）。用户要加页面、改外壳或调站点样式时使用。
---

# 站点业务层

范围：`app/components/`（跨页常驻壳层件与嵌在正文的交互件）、`app/routes/`（独立路由功能页）、`app/styles/`（样式入口如 `shiki.css`）。UI 库本体走 `write-ui` 技能。

## 规则挂载（按触发读，不凭记忆）

1. `references/contrast.md` — 写任何 class 串前：画布、表面填充、状态填充、独立语义前景的文字色配对
2. `references/showcase-shared.md` — 改 Showcase 三车道页面前
3. `.agents/skills/check-ui-rules/SKILL.md` — 写交互件、表单件、页面外壳前：组件复用与 WCAG 2.2 A/AA 下限（细则在其 `references/` 六份）
4. `.agents/docs/blueprints/app/components/<name>.md` 与 `app/routes/` — 壳层件、交互件、路由页的蓝图镜像
5. deliver `references/typography.md` / `motion.md` / `decoration.md` — 定字号行高、动效、装饰时
6. 方案取值看 `app/ui/schemes/<slug>/design.md`，业务层不写颜色字面值。

## 做法

1. 禁原生交互件：`button` / `input` / `select` 一律用 `app/ui/skins` 封装组件；`div` 不限；`<a>` 穿 `buttonVariants` 许可。
2. 壳层件改动影响所有路由，动手前核对蓝图门禁分层；嵌在正文的交互件随内容页一起双语验收。
3. 独立路由功能页不进 `_meta.ts`、不进 llms 集合；增删页面与分组时同步对应目录 `_meta.ts`（中英标题一体）。
4. 适配只做大小不改布局：窄屏与窄容器靠滚动、箭头提示与尺寸伸缩，断点与容器查询不切换排列方向与堆叠。

## 门禁

1. `pnpm types:check` 零警告 + `pnpm lint` 零警告。
2. 文字对比按 `contrast.md` 第 8 条实测：正文 ≥ 4.5:1，大字与必要图标 ≥ 3:1，静置 / hover / 选中 / 焦点各测一次。
3. 文档页正文改动转 `write-docs`；双语门禁 `node scripts/check-i18n-sync.mjs`。