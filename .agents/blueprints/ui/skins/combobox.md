# Combobox 皮肤（app/ui/skins/combobox.tsx）

1. 组合：内部装配 Picker（字段组 + 面板）与 ListBox。容器吃 `fieldGroupClasses`（input 皮肤同源单一正本；flex、cursor-text、高度、无效态与 focus-within 焦点环均由它自带）+ 帧描边串 `fieldFrameClasses`（`rounded-md border-frame border-border borderless:border-0`，定义见 `ui/skins/input.md` 第 8 条——容器无 fieldset，圆角与描边留在壳上；fieldset 缺口式重构后壳描边不再随 `fieldGroupClasses` 自带，禁用档同叠）+ `relative`——根不再用 `pickerClasses.root`；前后缀槽自带间距，容器不再加 `gap-x-2`。
2. 裸输入框（`input`）：`min-w-0 grow basis-0 self-stretch border-0 bg-transparent p-0 outline-none font-field text-sm placeholder:text-inherit`——透明融入壳面，文字与占位符继承壳的配对前景（正常读 `accent-foreground`、禁用读 `disabled-foreground`），有 trailing 时 `data-[trailing=true]:pr-9` 给右端钉住的后缀留位；装饰不内嵌，光标态随容器 `cursor-text`；禁用由壳级 `disabled` 选择独立禁用类串承担禁用观感，内层输入挂 `pointer-events-none`（原生 `disabled` 保留），禁用颜色由壳承担。
3. 前缀（`leading`）：控制档槽位 `inline-flex w-control shrink-0 self-stretch items-center justify-center`——44×44 整槽、图标居中（视觉内缩不贴边），骨架缺省 `Search` 图标。
4. 后缀（`trailing`）：控制档槽位钉在容器右端 `pointer-events-none absolute inset-y-0 right-0 inline-flex w-control items-center justify-center`——44×44 整槽、图标居中（视觉内缩不贴边）；有 trailing 时输入框 `data-[trailing=true]:pr-9` 给图标让位。
5. 面板：`pickerClasses.content`（圆角补偿 `p-[var(--radius-md)]` 已随配方自带，律见 `ui/schemes.md`「浮层与面板」第 1 条），锚定字段组容器、宽度锁容器。
6. 面板内视口：`listBoxViewportClasses` + `max-h-64` 上限——去 ListBox 自己的框（`border-0`）且不设自身圆角（圆角归面板，行 hover 由面板内边距兜住）；行吃 `listBoxClasses.item`（宿主菜单行不进独立列表的选中通道，键盘高亮仍吃共用 accent 配方，见 `ui/skins/listbox.md`）。`list` 槽逐键经 `mergeSlots` 与默认合并（viewport 合入 `viewportInPanel`、item 合入 `listBoxClasses.item`），消费方覆盖只写差异类、不整串替换——合并律同全库槽位约定（用户定 2026-11-28）。
7. 面板与面板内默认组件一律 `background`（用户定 2026-11-26）：面板沿用 Picker 的 background 底；面板内视口与条目透明融进面板、读面板继承的前景色，不铺 `muted`；自带面的件才挂 `bg-muted` 配 `muted-foreground`。
8. 专属令牌：无。
