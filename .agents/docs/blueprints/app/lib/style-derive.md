# 自定义风格快照与派生引擎（app/lib/style-derive.ts）

做什么：自定义风格快照与派生引擎——localStorage 键 `custom-style`，JSON `CustomStyleSnapshot{ version: 2, colors: { light: { primary, muted, accent, background }, dark?: { 同四槽 } }, chart?: { light, dark? }, radius: { base }, shadow: { series, color, darkColor? }, fonts: { sans, mono } }`；派生日/夜两档令牌，维护 `<style id="custom-style-layer">` 覆盖层与订阅门面；纯站点业务代码，住 `app/lib/`，不作 npm 包发布。

## 组合

- [style-color](./style-color.md) — 使用其 `clamp01`、`contrastRatio`、`formatOklch`、`parseOklch`、`Oklch`
- [factory-snapshot.gen](./factory-snapshot.gen.md) — 生成物：`scripts/sync-factory-snapshot.mjs` 从 `app/ui/schemes/minimal/index.css` 生成的出厂快照常量

## 步骤

- 快照正本：localStorage 键 `custom-style`，JSON `CustomStyleSnapshot{ version: 2, colors: { light: { primary, muted, accent, background }, dark?: { 同四槽 } }, chart?: { light, dark? }, radius: { base }, shadow: { series, color, darkColor? }, fonts: { sans, mono } }`。色值一律 `oklch()` 字面量；日档必填，夜档缺省 = `DARK_SHELF` 默认夜档（不做派生——深色化算法不可靠，用户定 2026-12-10，用户在夜档选过色才落盘）；`chart` 同样按档存（日档 `light` 必答、夜档 `dark` 缺省回退日档）；`radius.base` 为 `--radius-md` 的 px 字面量（如 `"12px"`）；`shadow.series` 取 `soft | halo | glow | inner | layered | elevation` 之一（不再存数值）；`shadow.color` 是**日档**阴影色、`shadow.darkColor` 是**夜档**阴影色（用户定 2026-12-10 追加：两档各给一色，推翻本日早先「阴影色不分日/夜档」的裁定——出厂日档中性灰 900、夜档 slate-900；`darkColor` 可缺省，缺时夜档回退 `color`，老快照因此保持日夜同色；校验时若有必须是合法 oklch）；两档色都是六套阴影系列共用的唯一色源（含 halo / glow），按当前档取用，非按系列分色；`fonts` 为字体栈原文。快照只存用户选定的基色（双档）与形状参数，不存任何派生结果；轨道色 `--track` 与轨道内阴影 `--track-inset` 也不进快照（见下）。
- v1 迁移：version 1 的单套基色老快照在读取侧迁移成 v2（`readSnapshot` 与 boot 脚本同法）——原值落日档、夜档落默认夜档；下一次写盘自然是 v2 整包。
- 出厂快照 = 自定义槽身份，受单一权威律约束（用户定 2026-12-11：出厂令牌只写在 minimal 静态出厂脸 `app/ui/schemes/minimal/index.css`，`scripts/sync-factory-snapshot.mjs` 从该文件解析生成 `app/lib/factory-snapshot.gen.ts`，引擎 `FACTORY_SNAPSHOT` / `DARK_SHELF` / 出厂墨色、图表锚定色、首帧 boot 脚本的内联回退、外观面板四格色板的 identity 全部消费生成物；`tests/factory-face-sync.test.ts` 锁定「生成物与 CSS 逐槽一致 + derive 派生律输出与静态 CSS 逐槽一致」两道门，predev / prebuild 自动重跑脚本，更新令牌只改 index.css 一处）：日档取 slate 梯四槽（用户定 2026-12-12：浅色档随夜档同族，品牌 slate-900 `oklch(20.8% 0.042 265.755)`、次要背景 slate-100 `oklch(96.8% 0.007 247.896)`、强调 slate-300 `oklch(86.9% 0.022 252.894)`、画布 slate-50 `oklch(98.4% 0.003 247.858)`）；`colors.dark` = `DARK_SHELF`（slate 档，见下）；`radius.base = "12px"`；`shadow = { series: "soft"（由 index.css 内 `litefy-shadow-series` 标记声明）, color: "oklch(20.8% 0.042 265.755)", darkColor: "oklch(20.8% 0.042 265.755)" }`（日/夜同墨，与日档品牌同值）；`fonts` 取 minimal 的 sans / mono 栈。「重置」把快照清空并回到出厂快照（即回到同一张出厂脸）。四槽取值全落在 Tailwind slate 梯上，色墙命中名照常显示（石板灰 900 / 100 / 300 / 50），不出现「自定义」。
- 引擎纯函数 `derive(snapshot, mode: "light" | "dark")` → `Record<变量名, 值>`，不触碰 DOM，供站点、面板与导出共用同一份。基色按档读取：日档 = `colors.light`，夜档 = `colors.dark ?? DARK_SHELF`（`readSnapshot` 已预先补齐 `dark` 槽，boot 脚本自行兑底）。派生律（v1 示例值，后续可调参）：

  | 目标变量 | 规则 |
  | --- | --- |
  | `--primary` / `--muted` / `--accent` / `--background` | 当前档基色原文（夜档缺省时为默认夜档原文） |
  | `--foreground` | 对 `background` 取对比度更高的深墨/白纸字面量（`./style-color` 的 `contrastRatio`；深墨 `oklch(14.5% 0 none)`、白纸 `oklch(98.5% 0 none)`，目标 ≥ 4.5:1，两档都不达标取更高者） |
  | `--primary-fg` / `--muted-fg` / `--accent-fg` | 同上，各对自己的基面计算 |
  | `--primary-hover` | 同 hue / chroma 只动 L：浅色 L+0.06（基色 L<0.30 时 +0.22），深色反向（−0.06，基色 L>0.70 时 −0.22），clamp 0–1。出厂日档品牌 slate-900 L20.8% 走宽步，答 `oklch(42.8% 0.042 265.75)`；出厂夜档品牌 slate-200 L92.9% 走宽步反向，答 `oklch(70.9% 0.013 255.51)` |
  | `--chart` | 按档读快照 `chart` 槽：日档 `chart.light`、夜档 `chart.dark ?? chart.light`，整槽缺省答出厂锚 `FACTORY_CHART`（`oklch(54.6% 0.245 262.881)` 蓝 600，由 sync 脚本从 minimal index.css 的 `--chart` 生成；minimal 品牌本身无彩，故出厂锚答蓝 600，neo / neon / flat 三案在自己的 CSS 里与各自品牌同值）。编辑器「图表色」槽按档写它，色墙只给彩色家族（图表系列不许无彩）；品牌不影响图表（用户定 2026-12-12） |
  | `--radius-xs` / `-sm` / `-md` / `-lg` / `-xl` | `md = radius.base`；xs = md−8、sm = md−4、lg = md+4、xl = md+12（px，clamp ≥ 0）；`md = 0`（编辑器「无圆角」）时五档一律 0，不留正偏移，否则 lg / xl 会漏出 4px / 16px 角 |
  | `--radius-pill` | 两态：`md = 0` → `0px`（开关、单选、进度条全部方角），否则 `9999px`（开关轨 / 单选圆全圆）。按钮族已回归圆角阶梯不成胶囊，无胶囊内距通道 |
  | `--shadow-ink` | 日档 = `shadow.color`（缺省补 `oklch(20.5% 0 none)`）；夜档 = `shadow.darkColor ?? shadow.color`（缺省补同值）；六套阴影系列按当前档共用的唯一色源，也是面状轨道内阴影的色源 |
  | `--elevation-faint` / `-subtle` / `-base` / `-elevated` / `-pressed` | 由 `shadow.series` 决定整串值（六套，见下表）；六套一律写 `color-mix(in oklab, var(--shadow-ink) {alpha}%, transparent)`，不写死颜色、不另读 `--primary`。档位由组件挑：编辑器只选系列与当前档阴影色，不做数值微调 |
  | `--font-sans` / `--font-mono` | 快照字体栈原文 |

  引用型令牌（`--border` / `--ring` / `--card` / `--focus-*` / 状态色族 / `--track` / `--track-inset`）不写覆盖——CSS 本就引用基色（`color-mix`），自动跟随。hover 不开放输入、状态色族不开放编辑，是定案。

  轨道色 `--track` 与轨道内阴影 `--track-inset` 是 `app/ui/schemes/base.css` 的共享引用型令牌（用户定 2026-12-10 方案 B）：`--track` 按档从 `--background` 混深墨 `color-mix(in oklab, var(--background) 88%|45%, oklch(14.5% 0 none))`（日 88% / 夜 45%，比例写死在 base.css 的 `:root` / `.dark`），`--track-inset` 写 `inset 0 1px 2px 0 color-mix(in oklab, var(--shadow-ink, oklch(14.5% 0 none)) 30%, transparent)`。两者不进 `derive()`、不进 boot 脚本、不进快照、编辑器不暴露——一条定义覆盖四案 + 自定义槽，避免逐案写八枚字面量与 boot 同步的漂移风险；因引用 `var(--background)` / `var(--shadow-ink)`，自定义槽改画布色或阴影色时自动跟随（阴影色分档后 `--track-inset` 也随档取当前 `--shadow-ink`），深浅切换交给 `.dark` 段重算。方案 B 原拟「引擎派生」，实现收敛为 CSS 引用型令牌；「不进快照、不暴露编辑器、不作为可选色」的裁定不变。详见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`「轨道车道」与 `.agents/docs/blueprints/app/ui/schemes/base.md` 职责 1。

  默认夜档（`DARK_SHELF`，用户定 2026-12-10 默认值：夜间不派生，给固定默认值——深色化算法不可靠，夜间也需要自己替换；单一权威律下由 sync 脚本从 minimal index.css 的 `.dark` 块生成）：取 slate 梯四槽——品牌色 slate-200 `oklch(92.9% 0.013 255.508)`、次要背景 slate-600 `oklch(44.6% 0.043 257.281)`、强调 slate-200 `oklch(92.9% 0.013 255.508)`、画布 slate-700 `oklch(37.2% 0.044 257.287)`。四个值全落在 slate 梯上，色墙命中名照常显示；出厂快照的 `dark` 槽即本值，夜档选色后整档替换。夜档阴影色另在 `shadow.darkColor` 答 slate-900 `oklch(20.8% 0.042 265.755)`（不在四槽内，由 index.css 的 `--shadow-ink` 生成）。前景 / 反白仍由对比度二选一兜底（同上表），hover 仍由明度步进派生，这两个不因双档改变。日 / 夜两档同族 slate：夜档画布 `slate-700` + 次要背景 `slate-600` 的明度台阶（ΔL 7.4）在浅色档按同一「沉一阶」方向落 `slate-50` / `slate-100`（ΔL 1.6），浅色档的台阶靠色族冷调而非明度差承担，故浅色档不加深、不另换档（用户定 2026-12-12）。

  阴影系列（编辑器小样用 `shadowSeriesCss(series, mode?)` 取 base 一档）：柔和 soft = 两三层小半径扩散；光晕 halo = 单层大横向扩散；辉光 glow = 双层零位移光环；内阴影 inner = `inset`；分层 layered = 2–5 层等差；层级 elevation = Material 三层（`-1px` / `0` / 铺开）配方。每系列内部 faint→elevated 递增扩散与浓度，pressed 一律 `inset`。配方按「几何 + 浓度」建模、按档组装整串值。**色源唯一且按档：六套系列（含 halo / glow）在同一档内颜色全部来自该档的 `--shadow-ink`——日档取 `shadow.color`、夜档取 `shadow.darkColor ?? color`，即用户在「阴影色」槽为该档选的色；不读 `--primary`、不按系列分色**（用户定 2026-12-10，否决「品牌光效读 primary / 日夜同表」的语义分叉：阴影色必须控制全部阴影，否则该选项对 halo / glow 无效即是废选项；系列个性只由几何配方承担，是发亮还是成影由用户选的色决定）。浓度日夜两档：日档按表，夜档 ×5（钉 ≤75%，口径对齐 minimal 自家夜档的黑影 40–65%），六套一律同律——影子的可感知度来自相对明度差，而 L* 在暗端被压缩（白底 8% 影子 ΔL*≈13，27% 灰底同 alpha 只有 ΔL*≈1），不加深则夜档阴影隐形。**阴影恒为用户所选色、靠明度差显影，不反相**（用户定 2026-12-10 方案 2：反相把影子读成发光 / 浮雕，不可控；装饰性阴影不承担 WCAG 1.4.11 的 3:1 义务——浅档影子有效对比本就 ≈1.1:1，3:1 由 border / focus ring 兑底；明度差恰是色弱用户最稳的通道）。
- 应用层：`apply(snapshot)` 维护 `<head>` 里唯一一枚 `<style id="custom-style-layer">`，内容 = `layerCss(snapshot)`——`:root { …日档变量… }` 与 `.dark { …夜档变量… }` 两段并列，两段基色各读各的档、阴影色各读各的档；`clear()` 直接移除该元素。覆盖层是样式表而不是 inline 属性：深浅切换交给 CSS，无需按 mode 重算，水合也不会看到服务端没渲染过的属性。自定义槽是唯一挂覆盖层的地方——路由进入预设车道（`editable === false`）时 `clear()`，快照保留。
- 同步（`root.tsx` 的 `CustomStyleSync`）：路由变化与 `storage` 事件时，按当前路由是否自定义槽决定 `apply` 或 `clear`；不再读主题 mode（两档已同在一层里）。
- 首屏防闪：`Layout` 的 `<head>` 内联一段精简脚本（`app/lib/style-boot.ts` 的 `CUSTOM_STYLE_BOOT_SCRIPT`），在任何绘制前读 `custom-style`（v1 老快照同法迁移）、判车道（`/neo` / `/neon` / `/flat` 前缀跳过）、按同一律生成整段 CSS（夜档基色与夜档阴影色缺省内联答默认夜档值）并建出同一枚 `<style>`。脚本与 `layerCss` 的同源由单测保证：同一快照下脚本写出的整段文本必须逐字符等于 `layerCss(snapshot)`。`--track` / `--track-inset` 不在脚本与引擎输出里，由 base.css 的共享定义在首屏样式中即时生效；`--chart` 在脚本变量表里按档输出（读快照 `chart` 槽，缺省答出厂锚），与 `derive()` 同律。
- 读快照的组件（面板里的自定义象限色块）用 `useSyncExternalStore(subscribeSnapshot, getSnapshotCached, () => null)`：服务端没有存储 → 先渲染出厂字面量，水合后立刻换成快照色，避免首帧属性与服务端不一致；`getSnapshotCached` 只在存储字符串变化时重建对象，`writeSnapshot` 会派发 `custom-style-change` 事件给同标签页的订阅者，跨标签页走 `storage`。
- 旧键 `brand-storage` / `muted-storage` / `background-storage` / `radius-storage` 不再读写，也不主动清理（无读取即失效）。
- 预设车道的运行期色梯已全部删除（`data-brand` / `data-muted` / `data-background`，2026-12-14）：站点不写这些属性，运行期换色只有快照派生一条路；品牌与背景一律由 `:root` / `.dark` 作答。
- 发布形态：纯站点业务代码，住 `app/lib/style-derive.ts`（同时有 `style-color.ts` 颜色原语、`style-boot.ts` 首屏脚本、`use-theme-tint.ts` hook 与生成物 `factory-snapshot.gen.ts`），不发布 npm 包、无独立版本轨；只服务 minimal 自定义车道的主题编辑器与导出。