# Paper 纸张（app/ui/schemes/base.css 的 `@utility paper` 与 `paper-*` 档位类）

蓝图：`schemes.md`「共享角色类」第 5 条。

1. 定位：无组件、无导出、无安装、无 registry 条目——类名即约定；原生元素挂档位类得一张真实纸。
2. 档位即 CSS 规范命名纸型全集（10 档 × 2 方向，闭集，纵向 mm）：`a3` 297×420、`a4` 210×297、`a5` 148×210、`b4` 250×353、`b5` 176×250、`jis-b4` 257×364、`jis-b5` 182×257、`letter` 215.9×279.4、`legal` 215.9×355.6、`tabloid` 279.4×431.8。不带 `landscape` 即纵向；`paper-tabloid-landscape` 即 ledger（17in × 11in），不单设 `ledger` 类；`paper` 基类只答纸面观感与内边距、不答尺寸，供自定尺寸 / 流式排版复用。
3. 命名两处同字：类名与文档表共用规范名，不自造后缀；mm 常量只住 `base.css` 一处；英寸制按规范换算 mm（8.5in=215.9、11in=279.4、14in=355.6、17in=431.8）。
4. 恒亮纸面：机制值 `--paper-surface` / `--paper-ink`（三案 `:root` 同值，纸白墨黑是物理常量非色板槽），utility 直读；夜间屏显与打印均白底黑字；不设 `bg-*` 覆盖车道。
5. 形态：`border-radius: 0`、内边距 `calc(var(--spacing) * 8)`（页边距由消费方按纸覆盖，如 `p-[18mm]`）、屏显 `box-shadow: var(--shadow-surface)`、`@media print` 内 `box-shadow: none`。
6. 尺寸闭集不可局部覆盖：`min-height` 承内容增高，跨页分页归业务；改纸型即换类，不在档位类叠 `w-full` 取窄屏适配（流式用 `paper` + 自己的宽度）。`cn` 的 `paper` 分组收敛全部档位互斥，`paper` 基类不入分组。
7. 打印车道：不在 CSS 写 `@page size`（声明具体尺寸会锁 Chromium 打印面板的纸张与方向，破坏降级换纸）；`@page` 只写 `margin: 0`，纸张类自带物理尺寸（默认 A4 时 A5 横向单据占上半张），纸型默认交驱动与对话框记忆。浏览器不按 `min-height` 自动换页，消费方自挂 `break-after: page`。打印按钮只在细指针设备显形（`pointer-coarse:hidden`；iOS / iPadOS iframe 打印会送父页面、Android Chrome `afterprint` 提前触发）；`printSheet` 不做 UA 嗅探。
8. 专属令牌：`--paper-surface` / `--paper-ink`（机制值，三案同值，声明 `:root`；`@media print` 读同值）。
9. 黑白附加类 `paper-mono`：opt-in、不互斥，与任意纸型叠加（`paper-a4 paper-mono`），不入 `cn` 的 `paper` 分组；不为尺寸类出变体，不默认挂在 `paper` 上。屏显与打印分工：
   - 屏显（`@media screen`）：`@scope (&) to (:is(控件, :has(控件)))` 限界，只压纸内非交互内容——非控件区的后代元素 `background-color` 归 `--paper-surface`、`background-image` 去除（渐变与纹理图）、`color` / `border-color` / `accent-color` 归 `--paper-ink`、`box-shadow` 与 `text-shadow` 置 `none`；非控件区的 `::before` / `::after` 同答；非控件区的 `img` / `canvas` / `svg` 灰度。控件区整体留在限界之外、外观原样：控件本体（`input:not([type="hidden"])`、`select`、`textarea`、`button`、`summary`、`[contenteditable]:not([contenteditable="false"])`、`[data-button]`，及交互 role：`button` / `combobox` / `listbox` / `option` / `textbox` / `searchbox` / `spinbutton` / `slider` / `switch` / `checkbox` / `radio` / `tab` / `treeitem` / `menuitem` / `menuitemcheckbox` / `menuitemradio`）、控件后代、含控件的容器（字段外壳、Switch 轨道、Slider 轨道等）——背景、边框、阴影、焦点环、悬停 / 禁用态、圆角与尺寸全不动。`a[href]` 不算控件，随正文压墨。
   - 打印（`@media print`）：纸内全部后代（含控件）统一纸白底、纸墨字与边框、去背景图与阴影，`img` / `canvas` / `svg` 灰度；控件与字段外壳（`[data-float]`）`border-radius` 归 0——小高度 + 大圆角主题下不再出现黑线胶囊。
10. 可编辑 / 可交互纸面：屏幕编辑态不得常驻 `paper-mono`。常驻 `paper-mono` 只给只读成品纸面（屏显与打印同答）；内含可编辑 / 可交互控件的纸面写 `print:paper-mono`——屏显保留控件真实外观，打印才强制纸墨。第 9 条的屏显限界是误挂纸面时的兜底，不替代 `print:paper-mono` 用法。