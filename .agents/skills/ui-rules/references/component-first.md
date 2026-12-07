# 组件优先

1. 写交互件先查组件库（`app/ui/skins/`）：有对应组件必须用组件；成品与零件二选一（皮肤通用外观律第 6 条），禁 Tabs 套 Tabs、Drawer 冒充侧栏
2. 链接观感是按钮：`Link`/`a` 引用 `buttonVariants` 既有形态再叠差异类（皮肤通用外观律第 11 条），禁止手写边框、阴影、位移按钮串；禁止 `Link` 内嵌 `Button`（嵌套交互）
3. 卡片分静态与可交互两态：静态卡禁 hover、光标与一切悬停动效（皮肤通用外观律第 7 条），库内形态是 Card；可点卡走 CardButton 或引 buttonVariants——动效由组件持有，页面不自贴 hover 串
4. 库里没有对应组件：停下，先判断该形态是否值得进库——值得就走 delivery 的 ui-source 参考立组件任务，完成前该功能不施工；业务层（`app/components`、`app/routes`、`app/demos`）禁止手写交互件，原生 `button` / `input` / `select` / `textarea` 一律不允许出现，选中态、hover 态、禁用态等状态类禁止手贴（状态由组件 `data-*` 持有）
5. 门禁强制：`scripts/check-native-interactive.mjs` 扫业务层 JSX 原生交互件，命中即 `types:check` 失败；豁免只在脚本 `JUSTIFIED` 表内登记（文件 + 标签级，一行一条带原因），改表 = 有意识的决定；每次改动完成后必须跑门禁，报错当场清零，不许带违规交付
6. 豁免：纯文字链接（无按钮观感）、门禁表内登记的教学演示画布（演示目标就是原始 utility 行为，如法则演示砖）
7. 同族选型看档位：开/关与两档布尔偏好用 `Switch`（档名走 children 说明文字或纯图标 aria-label）；`SegmentGroup` 只收三档及以上的互斥档位，两档也拼段组是错选（用户定 2026-12-07）