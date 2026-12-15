# Paper 纸张（app/ui/schemes/base.css 的 `@utility paper` 与 `paper-*` 档位类）

蓝图：schemes.md「共享角色类」第 5 条跨组件角色清单在本文件展开（对齐 card.md 先例）。

1. 定位：无组件、无导出、无安装、无 registry 条目——类名即约定；原生元素挂档位类得一张真实纸。
2. 档位即 CSS 规范命名纸型全集（10 档 ×2 方向，闭集，纵向 mm）：`a3` 297×420、`a4` 210×297、`a5` 148×210、`b4` 250×353、`b5` 176×250、`jis-b4` 257×364、`jis-b5` 182×257、`letter` 215.9×279.4、`legal` 215.9×355.6、`tabloid` 279.4×431.8。不带 `landscape` 即纵向，与 `@page { size: A4 }` 同读法；`paper-tabloid-landscape` 即规范中的 ledger（17in × 11in），不单设 ledger 类。`paper` 基类只答纸面观感与内边距、不答尺寸，供自定尺寸/流式排版复用。
3. 档位命名两处同字：类名与文档表共用规范名，不自造后缀；mm 常量只住 base.css 一处，消费方与业务不得复制第二份；英寸制纸型按规范英寸值换算 mm 写入（8.5in=215.9、11in=279.4、14in=355.6、17in=431.8）。
4. 恒亮纸面：机制值 `--paper-surface` / `--paper-ink`（三案 `:root` 同值，纸白墨黑是物理常量非色板槽），utility 内直读；夜间模式屏显与打印均白底黑字。走机制值而非配色槽，故按 schemes.md 形态 5「结构与机制值可进 utility」入本类，不设 `bg-*` 覆盖车道。
5. 形态：`border-radius: 0`（物理纸无圆角）、内边距取 `calc(var(--spacing) * 8)`（页边距由消费方按纸张覆盖成 `p-[18mm]` 一类实测量）、屏显 `box-shadow: var(--shadow-surface)`，`@media print` 内 `box-shadow: none`。
6. 尺寸闭集不可局部覆盖：`min-height` 承内容增高，跨页分页归业务；改纸型即换类，不在档位类上叠 `w-full` 取窄屏适配（要流式宽度用 `paper` + 自己的宽度）。`cn` 的 `paper` 分组收敛全部档位互斥，`paper` 基类不入分组。
7. 打印车道：不在 CSS 写 `@page size`——一旦声明具体尺寸（含 `portrait`/`landscape` 关键字），Chromium 即锁打印面板的纸张与方向选项，破坏「缺 A5 纸人工换 A4 纵向占半张」的降级流程；`@page` 只写 `margin: 0`，纸张类自带物理尺寸，对话框换纸即按该尺寸 100% 排布（默认 A4 纵向时 A5 横向单据占上半张），纸型默认值交打印机驱动与对话框记忆。浏览器不按 `min-height` 自动换页，消费方自挂 `break-after: page`。打印按钮归细指针设备：`window.print()` 在手机与平板上有基线支持，坏的是「只印这一块」——iOS / iPadOS 的 iframe 打印把父页面送进打印面板，Android Chrome 的 `afterprint` 在面板还开着时就触发、清理逻辑会提前拆掉 iframe；故 demo 的 Print 按钮挂 `pointer-coarse:hidden`，`printSheet` 不做 UA 嗅探、不加平台判断。
8. 专属令牌：`--paper-surface` / `--paper-ink`（机制值，三案同值，声明在 `:root`；`@media print` 亦读同值，无需重答）。
9. 黑白附加类 `paper-mono`：opt-in、不互斥，与任意纸型类叠加（`paper-a4 paper-mono`），不入 `cn` 的 `paper` 分组；实现是对纸元素整体 `filter: grayscale(1)`——令牌色、渐变通道与 JS 驱动的图表色一并转亮度灰度，屏显与打印同答（所见即所得，彩色打印机也按消费方要求出黑白）。纸面本身已是近白近黑，该类只治理纸内彩色内容；不为尺寸类出黑白变体（组合爆炸），也不默认挂在 `paper` 上（彩色打印机用户行为不变）。
