# 自定义风格快照与派生引擎（app/lib/style-derive.ts）

做什么：自定义风格快照与派生引擎——localStorage 键 `custom-style`，JSON `CustomStyleSnapshot{ version: 2, colors: { light: { primary, muted, accent, background }, dark?: { 同四槽 } }, chart?: { light, dark? }, radius: { base }, shadow: { series, color, darkColor? }, fonts: { sans, mono } }`；派生日 / 夜两档令牌，维护 `<style id="custom-style-layer">` 覆盖层与订阅门面；纯站点业务代码，不作 npm 包发布。

## 组合

- [style-color](./style-color.md) — 使用其 `clamp01`、`contrastRatio`、`formatOklch`、`parseOklch`、`Oklch`
- [factory-snapshot.gen](./factory-snapshot.gen.md) — 生成物：`scripts/sync-factory-snapshot.mjs` 从 `app/ui/schemes/minimal/index.css` 生成的出厂快照常量

## 步骤

### 快照与出厂

- 快照正本：同上 JSON。色值一律 `oklch()` 字面量；日档必填，夜档缺省 = `DARK_SHELF`（不派生）；`chart` 按档存（日档 `light` 必答、夜档 `dark` 缺省回退日档）；`radius.base` 为 `--radius-md` 的 px 字面量（如 `"12px"`）；`shadow.series` 取 `soft | halo | glow | inner | layered | elevation` 之一；`shadow.color` 是日档阴影色、`shadow.darkColor` 是夜档阴影色（可缺省，缺时夜档回退 `color`；校验时若有必须是合法 oklch）；两档色都是六套阴影系列共用的唯一色源（含 halo / glow），按档取用；`fonts` 为字体栈原文。快照只存用户选定的基色（双档）与形状参数，不存派生结果；`--track` / `--track-inset` 不进快照。
- v1 迁移：version 1 单套基色老快照在读取侧迁移成 v2（`readSnapshot` 与 boot 脚本同法）——原值落日档、夜档落默认夜档；下一次写盘为 v2 整包。
- 出厂快照 = 自定义槽身份，单一权威律：出厂令牌只写在 `app/ui/schemes/minimal/index.css`，`scripts/sync-factory-snapshot.mjs` 解析生成 `app/lib/factory-snapshot.gen.ts`，引擎 `FACTORY_SNAPSHOT` / `DARK_SHELF` / 出厂墨色、图表锚定色、boot 脚本内联回退、外观面板自定义槽四格色板 identity 全部消费生成物；预设车道的四色色卡归 `scheme-identities.gen.ts`（源为四案 `design.md` YAML，见 `style-templates.md`）；`tests/factory-face-sync.test.ts` 锁「生成物与 CSS 逐槽一致 + derive 输出与静态 CSS 逐槽一致」，predev / prebuild 自动重跑脚本，更新令牌只改 index.css。日档取 slate 梯四槽：品牌 slate-900 `oklch(20.8% 0.042 265.755)`、次要背景 slate-100 `oklch(96.8% 0.007 247.896)`、强调 slate-300 `oklch(86.9% 0.022 252.894)`、画布 slate-50 `oklch(98.4% 0.003 247.858)`；`colors.dark` = `DARK_SHELF`；`radius.base = "12px"`；`shadow = { series: "soft"（由 index.css 内 `litefy-shadow-series` 标记声明）, color: "oklch(20.8% 0.042 265.755)", darkColor: "oklch(20.8% 0.042 265.755)" }`；`fonts` 取 minimal 的 sans / mono 栈。「重置」清空快照回到出厂快照。四槽全落在 Tailwind slate 梯，色墙命中名照常显示（石板灰 900 / 100 / 300 / 50）。
- 默认夜档 `DARK_SHELF`（由 sync 脚本从 minimal index.css `.dark` 块生成）：品牌色 slate-200 `oklch(92.9% 0.013 255.508)`、次要背景 slate-600 `oklch(44.6% 0.043 257.281)`、强调 slate-200 `oklch(92.9% 0.013 255.508)`、画布 slate-700 `oklch(37.2% 0.044 257.287)`；夜档阴影色在 `shadow.darkColor` 答 slate-900 `oklch(20.8% 0.042 265.755)`（由 index.css 的 `--shadow-ink` 生成）。前景 / 反白仍由对比度二选一，hover 仍由明度步进派生。日 / 夜两档同族 slate；浅色档不加深、不另换档。

### 派生律

引擎纯函数 `derive(snapshot, mode: "light" | "dark")` → `Record<变量名, 值>`，不触碰 DOM，供站点、面板与导出共用。基色按档读取：日档 = `colors.light`，夜档 = `colors.dark ?? DARK_SHELF`（`readSnapshot` 已补齐 `dark` 槽，boot 脚本自行兜底）。

- `--primary` / `--muted` / `--accent` / `--background`：当前档基色原文。
- `--foreground`：对 `background` 取对比度更高的深墨 / 白纸字面量（`contrastRatio`；深墨 `oklch(14.5% 0 none)`、白纸 `oklch(98.5% 0 none)`，目标 ≥ 4.5:1，两档都不达标取更高者）。
- `--primary-fg` / `--muted-fg` / `--accent-fg`：同上，各对自己的基面计算。
- `--primary-hover`：同 hue / chroma 只动 L——浅色 L+0.06（基色 L<0.30 时 +0.22），深色反向（−0.06，基色 L>0.70 时 −0.22），clamp 0–1。出厂日档品牌 slate-900 走宽步答 `oklch(42.8% 0.042 265.75)`；出厂夜档品牌 slate-200 走宽步反向答 `oklch(70.9% 0.013 255.51)`。
- `--chart`：按档读快照 `chart` 槽（日 `chart.light`、夜 `chart.dark ?? chart.light`），整槽缺省答 `FACTORY_CHART`（`oklch(54.6% 0.245 262.881)` 蓝 600，sync 脚本从 minimal index.css 的 `--chart` 生成；neo / neon / flat 三案在各自 CSS 里与品牌同值）；色墙只给彩色家族；品牌不影响图表。
- `--radius-xs` / `-sm` / `-md` / `-lg` / `-xl`：`md = radius.base`；xs = md−8、sm = md−4、lg = md+4、xl = md+12（px，clamp ≥ 0）；`md = 0` 时五档一律 0。
- `--radius-pill`：`md = 0` → `0px`，否则 `9999px`。
- `--shadow-ink`：日档 = `shadow.color`（缺省补 `oklch(20.5% 0 none)`）；夜档 = `shadow.darkColor ?? shadow.color`（缺省补同值）；六套阴影系列共用的唯一色源，也是面状轨道内阴影色源。
- `--elevation-faint` / `-subtle` / `-base` / `-elevated` / `-pressed`：由 `shadow.series` 决定整串值（六套）；一律写 `color-mix(in oklab, var(--shadow-ink) {alpha}%, transparent)`，不写死颜色、不另读 `--primary`；档位由组件挑。
- `--font-sans` / `--font-mono`：快照字体栈原文。

引用型令牌（`--border` / `--ring` / `--card` / `--focus-*` / 状态色族 / `--track` / `--track-inset`）不写覆盖——CSS 本就引用基色（`color-mix`），自动跟随。hover 不开放输入、状态色族不开放编辑。

轨道色 `--track` 与 `--track-inset` 是 `app/ui/schemes/base.css` 的共享引用型令牌：`--track` 按档从 `--background` 混深墨 `color-mix(in oklab, var(--background) 88%|45%, oklch(14.5% 0 none))`（日 88% / 夜 45%，比例写死在 base.css 的 `:root` / `.dark`），`--track-inset` 写 `inset 0 1px 2px 0 color-mix(in oklab, var(--shadow-ink, oklch(14.5% 0 none)) 30%, transparent)`。两者不进 `derive()`、不进 boot 脚本、不进快照、编辑器不暴露。详见 `app/ui/schemes/elevation.md`「轨道车道」与 `app/ui/schemes/base.md` 职责 1。

阴影系列（编辑器小样用 `shadowSeriesCss(series, mode?)` 取 base 一档）：柔和 soft = 两三层小半径扩散；光晕 halo = 单层大横向扩散；辉光 glow = 双层零位移光环；内阴影 inner = `inset`；分层 layered = 2–5 层等差；层级 elevation = Material 三层（`-1px` / `0` / 铺开）配方。每系列内部 faint→elevated 递增扩散与浓度，pressed 一律 `inset`。色源唯一且按档：六套系列在同一档内颜色全部来自该档 `--shadow-ink`——日档取 `shadow.color`、夜档取 `shadow.darkColor ?? color`，不读 `--primary`、不按系列分色；系列个性只由几何配方承担。浓度日夜两档：日档按表，夜档 ×5（钉 ≤75%，口径对齐 minimal 夜档黑影 40–65%），六套同律。阴影恒为用户所选色、靠明度差显影，不反相；装饰性阴影不承担 WCAG 1.4.11 的 3:1 义务（由 border / focus ring 兜底）。

### 应用与同步

- 应用层：`apply(snapshot)` 维护 `<head>` 里唯一一枚 `<style id="custom-style-layer">`，内容 = `layerCss(snapshot)`——`:root { …日档变量… }` 与 `.dark { …夜档变量… }` 两段并列，两段基色与阴影色各读各的档；`clear()` 直接移除该元素。覆盖层是样式表而非 inline 属性；自定义槽是唯一挂覆盖层的地方——路由进入预设车道（`editable === false`）时 `clear()`，快照保留。
- 同步（`root.tsx` 的 `CustomStyleSync`）：路由变化与 `storage` 事件时，按当前路由是否自定义槽决定 `apply` 或 `clear`；不读主题 mode。
- 首屏防闪：`Layout` 的 `<head>` 内联 `CUSTOM_STYLE_BOOT_SCRIPT`（`app/lib/style-boot.ts`），在任何绘制前读 `custom-style`（v1 同法迁移）、判车道（`/neo` / `/neon` / `/flat` 跳过）、按同一律生成整段 CSS（夜档基色与夜档阴影色缺省内联答默认夜档值）并建出同一枚 `<style>`；脚本输出必须逐字符等于 `layerCss(snapshot)`。`--track` / `--track-inset` 不在脚本与引擎输出里；`--chart` 在脚本变量表里按档输出。
- 读快照的组件用 `useSyncExternalStore(subscribeSnapshot, getSnapshotCached, () => null)`：服务端先渲染出厂字面量，水合后换快照色；`getSnapshotCached` 只在存储字符串变化时重建对象，`writeSnapshot` 派发 `custom-style-change` 事件给同标签页订阅者，跨标签页走 `storage`。
- 旧键 `brand-storage` / `muted-storage` / `background-storage` / `radius-storage` 不再读写，也不主动清理。预设车道的运行期色梯已删除（`data-brand` / `data-muted` / `data-background`）。
- 发布形态：纯站点业务代码，住 `app/lib/style-derive.ts`（同域另有 `style-color.ts`、`style-boot.ts`、`use-theme-tint.ts` 与生成物 `factory-snapshot.gen.ts`），不发布 npm 包。