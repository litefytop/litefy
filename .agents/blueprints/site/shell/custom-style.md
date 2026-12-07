# 自定义风格快照与派生引擎（app/lib/style-derive.ts · packages/theme-tint/src/engine.ts · app/root.tsx 的 CustomStyleSync）

- 快照正本：localStorage 键 `custom-style`，JSON `CustomStyleSnapshot{ version: 1, colors: { primary, muted, accent, background }, radius: { base }, shadow: { series, color }, fonts: { sans, mono } }`。色值一律 `oklch()` 字面量；`radius.base` 为 `--radius-md` 的 px 字面量（如 `"12px"`）；`shadow.series` 取 `soft | halo | glow | inner | layered | elevation` 之一（不再存数值）；`shadow.color` 是阴影墨色（喂 `--shadow-ink`，默认 `oklch(14.5% 0 none)`＝中性灰 950；老快照缺该槽时读取侧自动补默认值，校验不拒绝）；`fonts` 为字体栈原文。快照只存用户选定的基色四组与形状参数，不存任何派生结果。
- 出厂快照 = 自定义槽身份（`colors` 取自定义 identity，`radius.base = "12px"`，`shadow = { series: "soft", color: "oklch(14.5% 0 none)" }`，`fonts` 取 minimal 的 sans / mono 栈）；「重置」把快照清空并回到出厂快照。
- 引擎纯函数 `derive(snapshot, mode: "light" | "dark")` → `Record<变量名, 值>`，不触碰 DOM，供站点、面板、导出与发布包共用同一份。派生律（v1 示例值，后续可调参）：

  | 目标变量 | 规则 |
  | --- | --- |
  | `--primary` / `--muted` / `--accent` / `--background` | 快照基色原文 |
  | `--foreground` | 对 `background` 取对比度更高的深墨/白纸字面量（`lib/color.ts` 的 `contrastRatio`；深墨 `oklch(14.5% 0 none)`、白纸 `oklch(98.5% 0 none)`，目标 ≥ 4.5:1，两档都不达标取更高者） |
  | `--primary-foreground` / `--muted-foreground` / `--accent-foreground` | 同上，各对自己的基面计算 |
  | `--primary-hover` | 同 hue / chroma 只动 L：浅色 L+0.06（基色 L<0.30 时 +0.22），深色反向（−0.06，基色 L>0.70 时 −0.22），clamp 0–1 |
  | `--radius-xs` / `-sm` / `-md` / `-lg` / `-xl` | `md = radius.base`；xs = md−8、sm = md−4、lg = md+4、xl = md+12（px，clamp ≥ 0）；`md = 0`（编辑器「无圆角」）时五档一律 0，不留正偏移，否则 lg / xl 会漏出 4px / 12px 角 |
  | `--radius-pill` / `--radius-disc` | 两态：`md = 0` → `0px`（按钮、徽标、开关、进度条、圆盘全部方角），否则 `9999px`（胶囊 / 全圆）。通道令牌 `--padding-pill-x = max(spacing*3, min(--radius-pill, height/2))` 自动跟随，方角钮左右内距退回基础 px，不用另补 |
  | `--shadow-ink` | 快照 `shadow.color` 原文（缺省补 `oklch(14.5% 0 none)`） |
  | `--elevation-faint` / `-subtle` / `-base` / `-elevated` / `-pressed` | 由 `shadow.series` 决定整串值（六套，见下表）；墨色层写 `color-mix(in oklab, var(--shadow-ink) {alpha}%, transparent)`、品牌层写 `color-mix(in oklab, var(--primary) {alpha}%, transparent)`，不写死颜色。档位由组件挑：编辑器只选系列与墨色，不做数值微调 |
  | `--font-sans` / `--font-mono` | 快照字体栈原文 |

  引用型令牌（`--border` / `--ring` / `--card` / `--focus-*` / 状态色族）不写覆盖——CSS 本就引用基色（`color-mix`），自动跟随。hover 不开放输入、状态色族不开放编辑，是定案。

  阴影系列（`SHADOW_SETS`，编辑器小样用 `shadowSeriesCss(series)` 取 base 一档）：柔和 soft = 墨色两三层小半径；光晕 halo = 单层品牌色大横向扩散；辉光 glow = 双层零位移品牌光环；内阴影 inner = `inset` 墨色；分层 layered = 2–5 层等差墨色；层级 elevation = Material 三层（`-1px` / `0` / 铺开）配方。每系列内部 faint→elevated 递增扩散与浓度，pressed 一律 `inset`。
- 应用层：`apply(snapshot)` 维护 `<head>` 里唯一一枚 `<style id="custom-style-layer">`，内容 = `layerCss(snapshot)`——`:root { …浅色档派生… }` 与 `.dark { …深色档派生… }` 两段并列；`clear()` 直接移除该元素。覆盖层是样式表而不是 inline 属性：深浅切换交给 CSS，无需按 mode 重算，水合也不会看到服务端没渲染过的属性。自定义槽是唯一挂覆盖层的地方——路由进入预设车道（`editable === false`）时 `clear()`，快照保留。
- 同步（`root.tsx` 的 `CustomStyleSync`）：路由变化与 `storage` 事件时，按当前路由是否自定义槽决定 `apply` 或 `clear`；不再读主题 mode（两档已同在一层里）。
- 首屏防闪：`Layout` 的 `<head>` 内联一段精简脚本（`packages/theme-tint/src/boot.ts` 的 `CUSTOM_STYLE_BOOT_SCRIPT`），在任何绘制前读 `custom-style`、判车道（`/neo` / `/neon` / `/flat` 前缀跳过）、按同一派生律生成整段 CSS 并建出同一枚 `<style>`。脚本与 `layerCss` 的同源由单测保证：同一快照下脚本写出的整段文本必须逐字符等于 `layerCss(snapshot)`。
- 读快照的组件（面板里的自定义象限色块）用 `useSyncExternalStore(subscribeSnapshot, getSnapshotCached, () => null)`：服务端没有存储 → 先渲染出厂字面量，水合后立刻换成快照色，避免首帧属性与服务端不一致；`getSnapshotCached` 只在存储字符串变化时重建对象，`writeSnapshot` 会派发 `custom-style-change` 事件给同标签页的订阅者，跨标签页走 `storage`。
- 旧键 `brand-storage` / `muted-storage` / `background-storage` / `radius-storage` 不再读写，也不主动清理（无读取即失效）。
- 三条预设车道的 `data-brand` / `data-muted` / `data-background` 档位块原样留在 `app/ui/schemes/*/index.css`，站点 UI 不再写这些属性；无 attr 即车道身份档。
- 发布形态：引擎与 hook 的 npm 出口在 `packages/theme-tint`（`litefy-theme-tint`），站点经 workspace 依赖引用同一份源码；`app/lib/style-derive.ts` 只做站点侧再导出（快照读写、出厂快照、`derive` / `layerCss` / `apply` / `clear`、订阅门面），不复制派生逻辑。
