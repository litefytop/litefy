# 自定义风格快照与派生引擎（app/lib/style-derive.ts · packages/theme-tint/src/engine.ts · app/root.tsx 的 CustomStyleSync）

- 快照正本：localStorage 键 `custom-style`，JSON `CustomStyleSnapshot{ version: 1, colors: { primary, muted, accent, background }, radius: { base }, shadow: { blur, alpha, offsetY }, fonts: { sans, mono } }`。色值一律 `oklch()` 字面量；`radius.base` 为 `--radius-md` 的 px 字面量（如 `"12px"`）；`shadow` 三参为数值（blur / offsetY 单位 px，alpha 单位 %）；`fonts` 为字体栈原文。快照只存用户选定的基色四组与形状参数，不存任何派生结果。
- 出厂快照 = 自定义槽身份（`colors` 取自定义 identity，`radius.base = "12px"`，`shadow = { blur: 6, alpha: 6, offsetY: 2 }`，`fonts` 取 minimal 的 sans / mono 栈）；「重置」把快照清空并回到出厂快照。
- 引擎纯函数 `derive(snapshot, mode: "light" | "dark")` → `Record<变量名, 值>`，不触碰 DOM，供站点、面板、导出与发布包共用同一份。派生律（v1 示例值，后续可调参）：

  | 目标变量 | 规则 |
  | --- | --- |
  | `--primary` / `--muted` / `--accent` / `--background` | 快照基色原文 |
  | `--foreground` | 对 `background` 取对比度更高的深墨/白纸字面量（`lib/color.ts` 的 `contrastRatio`；深墨 `oklch(14.5% 0 none)`、白纸 `oklch(98.5% 0 none)`，目标 ≥ 4.5:1，两档都不达标取更高者） |
  | `--primary-foreground` / `--muted-foreground` / `--accent-foreground` | 同上，各对自己的基面计算 |
  | `--primary-hover` | 同 hue / chroma 只动 L：浅色 L+0.06（基色 L<0.30 时 +0.22），深色反向（−0.06，基色 L>0.70 时 −0.22），clamp 0–1 |
  | `--radius-xs` / `-sm` / `-md` / `-lg` / `-xl` | `md = radius.base`；xs = md−8、sm = md−4、lg = md+4、xl = md+12（px，clamp ≥ 0）；`--radius-pill` / `--radius-disc` 不写（恒 9999px） |
  | `--elevation-faint` / `-subtle` / `-base` / `-elevated` / `-pressed` | 以 minimal 三层 elevation 为模板参数化：每层 = `0 {offsetY}px {blur}px -1px oklch(0% 0 0 / {alpha}%)`、`0 {offsetY×1.5}px {blur×1.6}px -2px oklch(0% 0 0 / {alpha}%)`、`0 {offsetY×3}px {blur×3}px -4px color-mix(in oklab, var(--primary) 14%, transparent)`；faint = offset×0.3 / blur×0.5 / alpha×0.5，subtle = ×0.6 三参同比，elevated = ×1.5 三参同比，pressed 恒为 `inset 0 2px 6px 0 var(--accent)` |
  | `--font-sans` / `--font-mono` | 快照字体栈原文 |

  引用型令牌（`--border` / `--ring` / `--card` / `--focus-*` / 状态色族）不写覆盖——CSS 本就引用基色（`color-mix`），自动跟随。hover 不开放输入、状态色族不开放编辑，是定案。
- 应用层：`apply(snapshot)` 维护 `<head>` 里唯一一枚 `<style id="custom-style-layer">`，内容 = `layerCss(snapshot)`——`:root { …浅色档派生… }` 与 `.dark { …深色档派生… }` 两段并列；`clear()` 直接移除该元素。覆盖层是样式表而不是 inline 属性：深浅切换交给 CSS，无需按 mode 重算，水合也不会看到服务端没渲染过的属性。自定义槽是唯一挂覆盖层的地方——路由进入预设车道（`editable === false`）时 `clear()`，快照保留。
- 同步（`root.tsx` 的 `CustomStyleSync`）：路由变化与 `storage` 事件时，按当前路由是否自定义槽决定 `apply` 或 `clear`；不再读主题 mode（两档已同在一层里）。
- 首屏防闪：`Layout` 的 `<head>` 内联一段精简脚本（`packages/theme-tint/src/boot.ts` 的 `CUSTOM_STYLE_BOOT_SCRIPT`），在任何绘制前读 `custom-style`、判车道（`/neo` / `/neon` / `/flat` 前缀跳过）、按同一派生律生成整段 CSS 并建出同一枚 `<style>`。脚本与 `layerCss` 的同源由单测保证：同一快照下脚本写出的整段文本必须逐字符等于 `layerCss(snapshot)`。
- 读快照的组件（面板里的自定义象限色块）用 `useSyncExternalStore(subscribeSnapshot, getSnapshotCached, () => null)`：服务端没有存储 → 先渲染出厂字面量，水合后立刻换成快照色，避免首帧属性与服务端不一致；`getSnapshotCached` 只在存储字符串变化时重建对象，`writeSnapshot` 会派发 `custom-style-change` 事件给同标签页的订阅者，跨标签页走 `storage`。
- 旧键 `brand-storage` / `muted-storage` / `background-storage` / `radius-storage` 不再读写，也不主动清理（无读取即失效）。
- 三条预设车道的 `data-brand` / `data-muted` / `data-background` 档位块原样留在 `app/ui/schemes/*/index.css`，站点 UI 不再写这些属性；无 attr 即车道身份档。
- 发布形态：引擎与 hook 的 npm 出口在 `packages/theme-tint`（`litefy-theme-tint`），站点经 workspace 依赖引用同一份源码；`app/lib/style-derive.ts` 只做站点侧再导出（快照读写、出厂快照、`derive` / `layerCss` / `apply` / `clear`、订阅门面），不复制派生逻辑。
