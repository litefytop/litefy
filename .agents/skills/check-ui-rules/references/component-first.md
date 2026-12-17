# 组件优先

1. 写交互件先查 `app/ui/skins/`：有对应组件必须用；成品与零件二选一（skin-rules 第 6 条），禁 Tabs 套 Tabs、Drawer 冒充侧栏。
2. 链接观感是按钮：`Link` / `a` 引用 `buttonVariants` 既有形态再叠差异类（skin-rules 第 11 条）；禁手写边框、阴影、位移按钮串；禁 `Link` 内嵌 `Button`。
3. 卡片分静态与可交互两态：静态卡禁 hover、光标与悬停动效（skin-rules 第 7 条），库内形态是 Card；可点卡走 CardButton 或引 `buttonVariants`——动效由组件持有，页面不自贴 hover 串。
4. 库里没有对应组件：停下，判断是否值得进库——值得就走 deliver 的 `write-ui` 参考立组件任务，完成前该功能不施工。业务层（`app/components`、`app/routes`、`app/demos`）禁手写交互件：原生 `button` / `input` / `select` / `textarea` 一律不许；选中 / hover / 禁用等状态类禁手贴（状态由组件 `data-*` 持有）。
5. 门禁 `scripts/check-native-interactive.mjs` 扫业务层 JSX 原生交互件，命中即 `types:check` 失败；豁免只在脚本 `JUSTIFIED` 表内登记（文件 + 标签级，一行一条带原因），改表 = 有意识的决定；改动后必须跑门禁，报错当场清零。
6. 豁免：纯文字链接（无按钮观感）、门禁表内登记的教学演示画布（如法则演示砖）。
7. 同族选型看档位：开 / 关与两档布尔偏好用 `Switch`（档名走 children 或纯图标 `aria-label`）；`SegmentGroup` 只收三档及以上的互斥档位，两档用段组是错选。