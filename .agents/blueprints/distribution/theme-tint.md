# theme-tint 运行时换色包（packages/theme-tint/** ↔ npm `litefy-theme-tint`）

- 归属：分发域。只分发「运行时换色」这一可选能力；不用即不安装、不导入，站点与消费方的 bundle 中自然不存在（tree-shaking 账成立）。静态单色分发仍走复制 CSS（编辑器「导出 CSS」与预设 showcase 的「复制此风格 CSS」），与本包互不捆绑。
- 结构：`src/color.ts`（OKLCH 解析/换算/对比度）、`src/engine.ts`（快照类型、派生律、覆盖层、订阅）、`src/boot.ts`（首屏防闪脚本字符串）、`src/use-theme-tint.ts`（headless hook）、`src/provider.tsx`（薄壳 Provider，唯一非 headless 职责 = 注入首屏脚本）、`src/index.ts`（出口）。
- 引擎 API：`derive(snapshot, mode)`、`DARK_SHELF`（默认夜档常量，见 `site/shell/custom-style.md`）、`layerCss(snapshot)`、`apply(snapshot)`、`clear()`、`FACTORY_SNAPSHOT`、`readSnapshot()`、`writeSnapshot()`（写盘后派发 `custom-style-change`）、`getSnapshotCached()` / `subscribeSnapshot()`（`useSyncExternalStore` 用的稳定快照与订阅）、`exportCss(snapshot)`、`SHADOW_SERIES`（六系列常量）、`shadowSeriesCss(series, mode?)`（系列 base 档整串，编辑器小样用；mode 缺省 light，夜档墨层 ×5 钉 ≤75% 加深——影子恒墨色不反相，律见 `site/shell/custom-style.md`）；派生律与快照形状见 `site/shell/custom-style.md`，站点与包共用同一份源码（站点经 workspace 依赖引用，不再复制一份）。单一权威律（用户定 2026-12-11）：出厂令牌只写在 `app/ui/schemes/minimal/index.css`，`DARK_SHELF` / `FACTORY_SNAPSHOT` / 出厂墨色 / 圆角 / 字体由 `scripts/sync-factory-snapshot.mjs` 解析该 CSS 生成的 `src/factory-snapshot.gen.ts` 读取，boot 脚本的内联回退值同源插值；包的出厂脸随消费方工作区的 CSS 走，本包不自备第二套出厂字面量。
- 覆盖层：`apply` 建/更新 `<style id="custom-style-layer">`，内容为 `layerCss` 产出的 `:root` 与 `.dark` 两段；`clear` 移除该元素。无 inline 属性，所以首屏脚本不会与水合打架，深浅切换也不需要 JS 重算。
- hook `useThemeTint()` 返回 `{ snapshot, setColor(mode, group, value), setRadius(base), setShadowSeries(series), setShadowColor(mode, value), setFonts(sans, mono), reset(), exportCss() }`：`setColor` 带档位（`light` / `dark`，引擎的 `ThemeMode`）；首笔夜档先种子默认夜档再写入（第一笔选色从预览所见起步）。`setShadowColor` 也带档位：夜档写 `shadow.darkColor`、日档写 `shadow.color`，两档各自独立（用户定 2026-12-10）。读写 localStorage `custom-style`、防抖写盘（120ms，卸载前 flush）、即时应用覆盖层、监听 `storage` 事件做跨标签同步。
- `ThemeTintProvider`：首屏前应用持久化值（把同一段引导脚本注入 `<head>`），子节点不变。
- 参数化接口：派生律按车道留位（自定义槽 = minimal 柔和律；neo 硬切 / neon 流动 / flat 加深三条律只留签名，v1 不实现——预设车道不可运行时改色）。
- 依赖：`peerDependencies` 只有 `react`（19+）；不依赖站点代码、不依赖 Tailwind 版本。包自身 `package.json` 出口直接指向 `src/index.ts`（workspace 内源码消费，不额外构建），发布前按需加 `tsc` 产物。
- 与站点关系：站点引用本包；包不引用站点。包内不出现文档站组件、路由或站点皮肤。
