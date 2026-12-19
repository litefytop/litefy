# 可操作（WCAG 2.1 / 2.2 / 2.4 / 2.5）

1. 键盘全通路：指针能做的键盘必须能做，`onClick` 与 `onKeyDown` 成对出现；只挂 pointer 事件的件算缺陷。
2. 原生激活优先：`<button>` 自带 Enter / Space，不再自接 keydown；`role="button"` 的非按钮元素必须补这两键。
3. 无键盘陷阱：模态件内 Tab 循环用 `trap-tab-key`（`dialog`、`drawer` 已接）；非模态浮层禁锁 Tab。
4. 焦点顺序 = DOM 顺序 = 视觉顺序：禁正 `tabIndex` 重排，要改顺序就改 DOM。
5. 焦点可见：只在 `focus-visible` 出环；方案不设全局兜底，每个可聚焦件由皮肤显式挂 `focus-visible:focus-ring`（destructive 件挂 `focus-ring-destructive`，外壳 `focus-within` 自答亦可）；禁裸 `outline: none`。
6. 危险件换危险环：用 `data-destructive` 这类语义属性捕捉，不在皮肤写死红环色。
7. 焦点不被遮挡：sticky 头部与工具条不盖住焦点件（`docs-shell.tsx` 的 sticky 头部即遮挡源）；可聚焦容器配 `scroll-mt`，滚动后实测焦点件完整可见。
8. 命中区下限：独立可点目标读 `var(--height-control)` —— 桌面 36×36（2.25rem），`@media (pointer: coarse)` 升 44×44（2.75rem，2.5.5 AAA 在触控成立）；硬底线 24×24（2.5.8 AA）全端成立，五类豁免中本库只认行内与等价两条（第 23、10–11 条），其余不作缩水理由。紧凑档只走 `.density-compact` / `[data-density="compact"]` 作用域（`pointer: fine` 下压到 2rem，触控下自动失效仍 44px），挂在容器上；紧凑容器内标准块用 `.density-regular` / `[data-density="regular"]` 复位回 2.25rem；禁逐控件覆写高度或尺寸令牌。取值属尺寸法（`schemes.md`「风格包形态」第 6 条与 `skins/button.md`）。
9. 行控件整行 ≥ 控件高（桌面 36 / 触控 44）：`padding-block: calc((var(--height-control) - 行高) / 2)` 反解，不写死 `height`。
10. 画到控件高会毁密度的件（拇指、图标、角标）用伪元素外扩：`content: ""; position: absolute; inset: calc(50% - var(--height-control) / 2)`；相邻目标净间距 < 12px 时外扩互压，退回真实尺寸。
11. Checkbox / Radio / Switch 热区由 label 行盒承担，禁把隐藏 input 放大到控件高。
12. 按钮命中即盒子（`min-h-control min-w-control`），无外边距；控件内图标随文字 `size-[1em]`，不撑大盒子。
13. 指针手势要有单点替代：双指缩放、长按、描摹轨迹都要给键盘或按钮等价物；`use-drag` 拖拽必配方向键移动或上 / 下移按钮。
14. 按下不触发：动作在 `pointerup` 完成；`onPointerDown` 只用于开始拖拽、滑块跟手这类连续件（`slider.tsx`、`drawer.tsx`）。
15. 指针可取消：拖拽、滑块、涂写类在指针滑出边界或按 Esc 后撤回原值，不把越界当提交。
16. 悬停内容三条件：可关闭（Esc 或焦点移开即关）、可悬停（指针能从触发件走到浮层不消失）、持久（移开触发件留时间再收；`tooltip` 的 `delay = 100` 只满足第三条）；长内容浮层（Popover / PreviewCard）三条全要。
17. hover 不许是唯一入口：悬停才出现的件（行内操作、revealed 按钮、hover 箭头 / 卡片）必须同时有 click 或 focus 触发路径；触屏没有 hover，`onPointerEnter` 后的 `onClick` 要能完成同一动作；键盘等价车道是 `group-focus-visible`，两条都要接。
18. 内容不因超时消失：倒计时、会话过期要能延长，至少先警告；不静默丢已填内容。
19. 滚动锁定克制：模态锁滚由全视口滚动壳承载（Dialog / Drawer 骨架自带，`overscroll-behavior: contain` + ≥1px 可滚区间）；非模态浮层不锁页面滚动。
20. 绕过重复区块：文档站设 skip link 指向主区（`docs-shell.tsx` 已接：网格根首子节点 `<a href="#main-content">`，`sr-only focus:not-sr-only`，`main` 挂 `id` 与 `tabIndex=-1`）。
21. 单字符快捷键：本库不发单字符绑定；文档站若发，须可关闭或重映射，且未聚焦输入框时才生效。
22. 键盘交互要写进文档：新增键位同步 `content/docs/**` 的「键盘交互」表，没写视为不存在。
23. 行内车道豁免：正文链接、Tooltip 触发词、目录 / 面包屑链接不撑高（2.5.8 行内例外）——撑高会撕裂行距。
24. 连体组 / 连体壳内层让位给壳：`min-height: 0` + `align-self: stretch`，内层重复下限会顶高整条。
25. 输入类热区即自身：`min-height: var(--height-field)` 写在带边框壳上，内容更高自然长高；字段下方状态提示同取该下限，替换描述文字时行节奏不跳。
26. `title` 不是信息通道：触屏不显示、键盘不触发、样式对比不可控——只许当桌面鼠标冗余提示。文本被裁（`truncate` / `line-clamp`）必须有可见替代：折行（`max-w-full`）或点击展开（`table.tsx` 的 CollapseCell）；要真提示上 Tooltip，且先补第 16 条的 Esc 与外部点击关闭（`blueprints/app/ui/components/tooltip.md` 现缺）。纯图标件名字走 `aria-label`，不走 `title`。