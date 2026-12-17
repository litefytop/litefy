# FilterCombobox 骨架（app/ui/components/filter-combobox.tsx）

做什么：收合式组合筛选器。收起时只显示 trigger 按钮（无规则显示 `texts.triggerText`，有规则追加 `(${count})` 后缀，如 `Filter (3)`）；点开 Dialog 面板编辑规则，`value` / `onChange` 传出 `FilterRule[]`。

## 组合

- [button](./button.md) — 使用其 `Button`
- [combobox-query](../utils/combobox-query.md) — 使用其 `ComboboxSuggestion`、`FilterComboboxField`、`FilterComboboxState`、`FilterComboboxTexts` 等
- [dialog](./dialog.md) — 使用其 `Dialog`
- [filter-query](../utils/filter-query.md) — 使用其 `FilterRule`、`toFilterParams`

## 步骤

### 交互

- 形态：trigger + Dialog 面板——`data-slot="trigger"`（search 图标 + 文案按钮，`aria-haspopup="dialog"` + `aria-expanded`）；面板是受控 Dialog（`open` / `onOpenChange`），showModal 居中、原生 Esc cancel、backdrop 点击关闭、trap-tab-key 焦点圈；不做浮动定位、popover manual、anchor、match-width。
- 面板布局：bar（token 输入流）→ 列表区（条件列表 / 候选列表双态，文档流内嵌）→ 状态区 → footer 提示行（与 cmd footer 同款）。面板固定高（皮肤 flex 列 + `h-[min(24rem,calc(100dvh_-_3rem))]`），列表 `flex-1 min-h-0 overflow-y-auto` 占剩余空间，footer 增高只压列表；不弹第二层浮层、不嵌套编辑面板。
- `FilterComboboxStatus`：面板状态区原子件，`loading` / `error` / `resultCount` 三态播报——loading 走 `role="status"`（`loadingText`），结果数以 `sr-only` 拼进 `resultCountText` 的 `{count}`，error 走 `role="alert"`（`errorText` 缺省回显 error）；外观归 `classNames.status` / `classNames.error` 与 styles 槽，骨架零外观。
- footer 提示行：左侧固定 ↑↓ 键帽（`aria-hidden`），右侧动态提示（`hint` 槽，id 拼进输入框 `aria-describedby`）随阶段变——条件列表态「↵ 编辑 / Del 删除 / Space → 筛选列名」（`enterEditText` / `deleteHintText` / `spaceSearchText`）；`field` / `operator` 阶段「↵ 选择 / esc 取消」（`enterSelectText` / `escHintText`）；`value` 阶段由 `resolveValueHint` 驱动（日期格式 + 分隔符键帽）；触屏与窄屏整行隐藏（`pointer-coarse:hidden max-sm:hidden`）。溢出保护：footer `flex-wrap min-w-0`，右侧提示组 `min-w-0 flex-wrap justify-end`，键帽组 `shrink-0`。
- 输入区：一根连续 token 输入流——草稿 chip 与输入框同处一个 `flex-wrap` 行，输入框是最后一个伸缩件（`flex-[1_1_8rem] min-w-16`），光标恒在末尾；不因阶段切换分段、重置或换位；无固定前缀、无独立「已选展示区」。
- 列表区一物两用：无输入（`field` 阶段且空）显示已提交条件列表——普通行（无边框、无背景、无 hover 下划线，`option` / `optionLabel` 槽，行尾 `chipRemove` 移除钮），竖排在 `list` 槽（`data-slot="rules-list"`，`role="listbox"` / `role="option"`，`aria-selected` 标键盘高亮）；有输入或处于 `operator` / `value` 即换候选列表；清空回条件列表；bar 内不展示已提交条件。
- 列表容器常驻：`list` 槽始终渲染（空态无内容、无 listbox 语义，仅占位），footer 钉底；`data-slot` 空态 `list`、条件态 `rules-list`、候选态 `suggestion-list`。
- 草稿 chip：选列后列名以虚线草稿 chip（`draft` 槽）落入输入流紧贴光标；选操作符后扩为「列名 + 操作符」；值输入中光标跟在 chip 后输入框。chip 纯视觉（`aria-hidden`），语义由占位与 `role="status"` 播报；`Esc` 逐级回退即 chip 逐级收缩（`value → operator → field`）。
- 草稿控制钮跟在输入框后并可换行：确认钮（`submit` 槽，`Check`，可访问名 `texts.submitText`）仅在 `value` 阶段且草稿非空时出现，点击或 `Enter` 校验并固化规则，失败由 `role="alert"` 播报、不固化；放弃钮（`cancel` 槽，`X`，`texts.cancelDraftText`）在 `stage !== "field"` 出现，点击放弃整条草稿回 `field`（与 `Esc` 逐级回退互补）；两钮与条件行移除钮复用 `Button`（图标走 `icon` 槽、`data-pure-icon`，自带 `data-field-trailing`）。
- 候选列表：bar 下方文档流渲染（非浮层），仅「有输入或处于 `operator` / `value`」且有条目时渲染；未渲染时输入框不指向它；`aria-controls` 与 `aria-activedescendant` 指向列表条目。
- 阶段 `stage: "field" | "operator" | "value"`，三段共用同一输入框与候选：
  - `field`：按字段名 / 标签 / 别名过滤；空输入时默认显示条件列表，按空格（`preventDefault`，不进草稿）或 `→` 切到字段候选（空输入下 `→` 无光标副作用），`Backspace` 从候选回条件列表（不删规则）；无开合钮。
  - `operator`：候选只取该列 `operators`，只显示 `texts.operatorLabels`（默认 `is` / `is not` / `greater than` / `at least` / `less than` / `at most` / `between` / `not between` / `before` / `after` / `contains` / `does not contain` / `is empty` / `is not empty`），不显示键名；选中切 `value` 并聚焦输入框。
  - `value`：按操作符校验（单值非空；区间按可替换分隔符切两值并校验两侧）；`Enter` 或提交钮追加规则回 `field`；枚举字段（`options` 非空）复用候选展示选项、输入过滤，选中即提交；数字 / 日期字段不做值候选。
- 值阶段提示（`resolveValueHint` 返回数组，footer 右侧水平排列）：日期字段必有格式提示（`dateValueHint`，如 `Format YYYY-MM-DD`）；区间必有分隔符键帽提示（`separatorLabel` + `<kbd>`，无示例值）——数字 `separatorKeys`（`␣` `,` `/`）、日期 `dateSeparatorKeys`（`␣` `,` `/` `-`）；日期区间两条、数字区间一条；文本 / 数字单值 / 枚举无。
- 日期固定 ISO `YYYY-MM-DD`，不做其他格式解析；无值操作符（`isEmpty` / `isNotEmpty`）跳过值输入直接成规则。
- `Esc` 逐级回退 `value → operator → field`（各段拦截）；`field` 阶段不拦截，交给 Dialog 原生 cancel 关闭面板；条件列表态 `Enter` 编辑高亮行、`Del` 删除、空输入 `Backspace` 删末尾规则；行支持 `↑` / `↓` 高亮（`data-highlighted="true"`）、`mousemove` 跟随、点击编辑（点按钮除外）；编辑回填为草稿。
- 关闭面板即放弃草稿回 `field`，已提交规则保留；关闭途径：backdrop 点击、Esc（Dialog cancel）。
- 条件行：`option` / `optionLabel` 纯文本 + 行尾移除钮（`chipRemove`，`X` 图标，独立可访问名），无边框 / 背景 / 下划线。
- 输入区与列表区容器不带背景：透明融进面板；输入条为 input group 容器：搜索图标前缀（`prefix` 槽，`size-11`，负左边距出血）→ 草稿 chip → 输入框 → 确认 / 放弃钮（标准 44px，`data-field-trailing` 仅此两钮发射）；清空钮（`clear` 槽，`RotateCcw`，可访问名 `texts.clearText`，点击清空全部规则回 `field`）是容器后缀段：`size-11`、`-mr-2` 负右边距出血、`bg-background`，有已提交规则时显示；`resultCount` 不在面板内显示，仅供状态区 sr-only 播报。
- trigger：`aria-haspopup="dialog"` / `aria-expanded`（不做 aria-controls）；面板打开聚焦输入框；`focusInput` 在面板未开时先开再聚焦。

### 行为 / 状态

- props：`fields`、`value` / `defaultValue`（`FilterRule[]`）、`onChange`、`texts`、`separators`、`fetcher` + `onResult` / `onError`（AbortController 竞态）、`resultCount`（仅 sr-only 播报）、`renderOption`、`dialogClassNames` / `dialogStyles`（直通 Dialog，`content` 与 `panel` 槽拼接）、`classNames`、`styles`、`ref`。
- 内部只持面板开合、阶段、草稿文本、active 索引、loading、error；查询正本只有 `rules`。
- 入口外观由皮肤承担（`skins/filter-combobox.md`）：trigger 为标准 44px outline 按钮，无 `size` prop；骨架不感知尺寸档。
- `disabled` 不改变面板开合，只原生禁用 trigger 与全部控件并由 JS 阻断编辑链路（候选不渲染、`focusInput` 与开面板无效）；开面板时被禁用即冻结在禁用外观。
- 候选列表有条目才渲染；Dialog 内容保持挂载；提交链路 `toFilterParams` 风格扁平规则数组 + 新 `AbortController` + `onResult` / `onError`，`AbortError` 不写状态不回调。
- 无障碍：trigger 普通按钮；输入框 `role="combobox"` + `aria-expanded` / `aria-controls` / `aria-activedescendant` / `aria-autocomplete="list"`；候选与条件列表 `role="listbox"` / `role="option"`，高亮 `data-highlighted="true"`，条件行 `aria-selected`；键帽组 `aria-hidden`，动态提示 id 拼 `aria-describedby`；`role="status"` 常驻播报阶段与结果数，`role="alert"` 播报校验错误；Tab 顺序 = DOM 顺序。
- `FilterComboboxRef`：`reset`、`submit`、`getRules`、`focusInput`。
- `disabled` 组级禁用：根输出 `data-disabled` / `aria-disabled`，trigger、输入、submit、cancel、clear 原生禁用；候选不渲染，commit / submit / reset / 聚焦 / 开面板 / 选择 / 编辑 / 删除 / 键盘处理均由 JS 阻断；条件行移除钮同步禁用。遵循 `schemes.md`「皮肤行为契约」第 1 条：根不挂 inert；皮肤用 `mergeSlots` 完整替换禁用类串，保留布局、移除 hover / focus / active 并显式禁用色与 `cursor-not-allowed`。
- 槽位：`{ root; trigger; triggerLabel; panel; bar; prefix; chipRemove; input; draft; hint; hintKeys; hintKey; footer; list; option; optionLabel; optionDetail; submit; cancel; clear; status; error }`；骨架零样式（`chipRemove` 专指条件行移除钮）。
- 文案全走 `texts` 契约（见 `combobox-query.md`），不内置 i18n 运行时；trigger 只有 `triggerText`（默认 `Filter`）+ 组件追加计数后缀；条件列表 aria-label 复用 trigger 同串；`enterSelectText`（默认 `Select`）/ `escHintText`（`Cancel`）/ `enterEditText`（`Edit`）/ `deleteHintText`（`Delete`）/ `spaceSearchText`（`Search fields`）。
- 不做：括号分组、AND/OR 切换、保存视图、异步字段搜索、多日期格式解析、SQL/DSL 拼接。

### 表格筛选入口（约定）

- 筛选入口待定：本组件独立产出 `FilterRule[]`，消费方放表格上方或工具栏，`value` / `onChange` 直传，经 `applyFilters` 或后端生效。
- 高级筛选外挂在表格工具栏：trigger 即标准 outline 按钮，与列选择器同款同高；独立使用合法。
- 重置走面板内 clear；高频字段靠 `fields` 的 `aliases` 缩短输入；cell 变体仅限 list / settings 行；普通表单垂直 label。
- 未来扩展口：`FilterRule[]` / `toFilterParams` 值契约可与其他筛选形态组合。