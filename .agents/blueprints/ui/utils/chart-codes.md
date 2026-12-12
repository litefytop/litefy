# chart-codes 图表色码池（app/ui/utils/chart-codes.ts）

1. 职责：图表取色的**固定色码池**——22 个 Tailwind 色相族 × 11 档真值（同读 `./tailwind-palette`，不另抄一份）。把任意锚值映射到色码，并按「同色相明度阶梯 → 相邻色相补位 → 换族」给出档序列。图表色值一律来自色码字面，**不做 OKLCH 插值**（用户定 2026-12-12：不再从任意色码里算，只允许在固定色码里选）。
2. 色彩度量：`Oklch`（l / c / h 三分量）与一组纯函数——`parseOklch` 解析 `oklch()` 字符串（l 支持 %，非法返回 null）、`srgbToOklch` / `oklchToSrgb` 双向转换（oklchToSrgb 出线性 sRGB，色域裁剪与亮度计算共用）、`clampChroma` 二分压彩度落回 sRGB 色域、`relativeLuminance`（WCAG 线性 sRGB 加权）与 `contrastRatio`（(亮 + 0.05) / (暗 + 0.05)）。
3. 码表：模块加载时把 `TAILWIND_FAMILIES` 摊平成 `CHART_CODES`（242 格，family / shade / value / oklch）；`codesOfFamily` 按档位升序取单族，`codeAt` 取单格（查无返回 null）；族坐标（色相与彩度）取该族 600 档。
4. 锚映射 `nearestCode`：按代价 `色相角距 × 0.03 × 有彩权重 + |ΔL| + |ΔC| × 0.5` 取最小——色相角距压过明度差，避免把蓝映射到青；锚彩度 ≤ 0.02 视为灰、不计色相。命中后一律用色码字面，不用原值——`--chart` 是任意品牌值时也先落码。
5. 相邻族 `neighborFamilies(family, count = 2)`：按族 600 档色相的环形角距升序，跳过自身；有彩锚（族彩度 ≥ 0.05）跳过灰族——slate / gray 的色相贴在蓝上，但无彩，不配当「相邻色」。
6. 档序列 `buildSeries(anchor, background, count)`：每 5 个为一组——首档锚码（只核对底下限，锚本身够亮就保留，不压高光），其余同族明度邻档沿 `dir` 与反向交替取；方向 `dir`：亮底向深（锚已很深 L < 0.5 时改向浅），暗底向亮（锚已很高 L > 0.7 时向深）；组内任意两档 L 差 < 0.025 剔除（暖色同明度挨在一起会糊）。同族可辨档不足（夜间深档会沉底）才借相邻色相，且只借能过带的档；组耗尽换下一个未用族（同档位，缺档回 500）再组，色相用尽后按已用序列循环。
7. 对底闸：亮底 `≥ 1.5:1`，暗底 `[2, 8]:1`；锚档只核下限，其余档过完整带，族内先沿 `dir` 找、找不到再翻另一侧，整族都过不了带时该组弃用、换下一个族。
8. 分类色板：`fixedCodes(anchor, count)` 取 red / green / blue / orange / cyan / violet / amber / pink 八族 400 档打底，超出按锚族角距从族表 400 档续接；`anchoredSeries(anchor, count)` 首档锚码，其余取全表 400 档按色相角距由近到远（角距 ≥ 40° 的先排），同色相剔除。
9. 消费方：`useChartPalette` 的 `mono` 与 `useSameFamilyShades` 直接吃 `buildSeries`，`fixed` / `anchored` 的溢出补色走族表 400 档；hook 只做探针与档位解析，不插值。
10. 分发与边界：registry 条目 dependence `tailwind-palette`（相对导入随文件闭包带走）；`count` 超过可辨容量时按已用序列循环补齐，不出非法值。安装与 API 正本为 `content/docs/utils/chart-codes.zh.mdx`。
