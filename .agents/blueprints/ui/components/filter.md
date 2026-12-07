# Filter 骨架（app/ui/components/filter.tsx）

- 职责：筛选侧栏抽屉（用户定 2026-12-01）：触发钮 + 侧边抽屉面板——点击触发钮从侧边滑出筛选面板（sidebar 式），字段配置驱动渲染筛选条件，产出 `FilterRule[]`（与 `utils/filter-query.ts`、FilterCombobox 同一契约）；不再承担页面布局，表格等消费内容由消费方自行组合（组合示例归模板，demo 不带表格）。

## 布局 / 结构

- 导出：`Filter`（组合骨架）、`FilterFieldConfig`、`FilterFieldType`、`FilterTexts` 及各 props 类型；无 `children`
- 根内两件：触发钮 + 抽屉（复用 Drawer 骨架，不传 drag）；`placement?: DrawerPlacement` 决定滑出方向，默认 `left`，size 固定 `md`；抽屉开合由 Filter 内部 state 承载，无受控开关 API
- 抽屉面板无头（无标题、无右上关闭钮，用户定 2026-12-01）：面板即字段栈，面板底为操作行——通栏 Close 文字钮（`texts.closeText`）关闭抽屉，操作行上压发丝线（外观归皮肤）；面板宽取 Drawer `sm` 档（20rem，用户定收窄）
- 触发钮：文案 + 激活规则数徽标（当前规则数，0 时徽标不渲染）；`aria-haspopup="dialog"` / `aria-expanded` 标记抽屉开合
- 面板字段自上而下：统一文本搜索框 → 全部字段段平铺 → 高级筛选容器（普通容器，无折叠动画——用户定 2026-12-02 弃用 Disclosure 反向披露：动画容器的 overflow:hidden 持续裁剪内容，改用普通 div，内部行全宽）
- 字段配置 `FilterFieldConfig`：`{ name, label, icon?, type, ... }`；`type: "text" | "enum" | "number" | "date"`（`collapsible` 字段已随披露区移除，用户定 2026-12-02）
  - `text`：不单独成段，统一进顶部搜索框——一个 input 模糊匹配全部文本列；产出一条虚拟字段规则 `{ field: searchField（默认 "q"）, operator: "contains", value: 输入文本 }`，跨列匹配语义由消费方或后端解释；空输入不产出规则
  - `enum`：段下竖排**纯文本全宽选项行**（用户定 2026-12-02 对齐 Polaris 旧版筛选面板截图——弃用 Checkbox 行，一行一个普通文本按钮，`options: { label, value }[]`），多选——点击累积、再点取消；行发 `data-selected` / `aria-pressed` 标记选中；选中集合产出 `{ field, operator: "is", value: string[] }`（任一命中语义），清空不产出规则；从单值字符串规则派生时视作单元素数组（与 FilterCombobox 同源互改：combobox 编辑以空格连接展示、整值替换写回）
  - `number`：段下一个 NumberRangeInput 紧凑区间输入（两个 5 字符宽输入框中间 `-` 分隔，见 `number-range-input.md`；`maxLength` 按字段上限位数给）；两值齐发产出 `{ field, operator: "between", value: [min, max] }`，只填一侧产出 `gte` / `lte`
  - `date`：恒为一个 DatePicker `mode="range"` 区间选择（用户定 2026-12-01 只用区间查询——区间可表达单日（起止同日），单选不能表达区间；不再提供 `mode` 字段），按钮触发器、恒为单行；两值齐发产出 `{ field, operator: "between", value: [start, end] }`（ISO 字符串数组），单侧产出 `after` / `before`；DatePicker 自带清除钮清空（`clearText` 取 `texts.clearText`），不再由 Filter 注入行尾清除钮；DatePicker 传入 `presets` 快捷区间（用户定 2026-12-07：今天 / 昨天 / 本月 / 上个月 / 今年，语义换算在 Filter——date-math 的 `currentDate` / `addDays` / `addMonths` / `startOfMonth` / `endOfMonth` / `dateFromParts` 现算，规则值存绝对日期，避免跨天语义漂移）；面板为日历旁挂 list 的紧凑双列（用户定 2026-12-07 三次定稿，弃菜单优先两段态），快捷项点击即产出对应 `between` 规则；快捷项标签取 `texts.todayText` / `yesterdayText` / `thisMonthText` / `lastMonthText` / `thisYearText`
- 段标题结构：图标（消费方经 `icon` 传入 ReactNode，缺省无图标只留列名）+ 列名文本；标题是纯展示行，无交互
- 高级筛选容器：普通 div（无折叠、无 overflow 裁剪），内嵌 FilterCombobox，`fields` 由 Filter 的字段配置派生（name/label/type/options 映射），`value` / `onChange` 接 Filter 的同一份规则数组——面板控件与高级筛选条件列表同源互改；combobox 产出的分隔符字符串值在派生侧归一（复用 `filter-query.ts` 的 `splitSegments` / 日期解析）；combobox 的触发钮文案与输入占位可由消费方修改（用户定 2026-12-02）——骨架经 combobox `texts` 注入 `triggerText` / `placeholder` = `texts.advancedFilterText`（默认 `Advanced filter`），其余 combobox 文案仍走 FilterCombobox 自身 `texts`

## 行为 / 状态

- 规则数组是唯一正本：`value` / `defaultValue: FilterRule[]`，`onChange(rules)` 全量回传；各控件从规则数组按 `field` + `operator` 派生当前值，编辑即写回
- 同字段多规则：控件写回时先移除该 field 的旧规则再追加新规则，保持一控件一规则（text 搜索除外——虚拟字段独立）
- 抽屉开合为组件内部状态；ESC / 背景点击关闭走 Drawer 内置链路；`disabled` 阻断打开
- `disabled` 组级禁用：根输出 `data-disabled` / `aria-disabled`，触发钮禁用不可开；面板内搜索框、枚举行、NumberField、DatePicker 原生禁用 + JS 阻断，高级筛选同步禁用
- 无障碍：触发钮 `aria-haspopup="dialog"` + `aria-expanded`；搜索框 `aria-label` 复用 `texts.searchPlaceholder`（默认 `Search`）；枚举行是 `aria-pressed` 多选按钮，段标题经 `aria-labelledby` 与组关联；NumberRangeInput 两框 `aria-label` 取 `texts.minLabel` / `texts.maxLabel`；底部 Close 钮文字即 `texts.closeText`
- `texts` 契约（默认英文，宿主整体替换换语言）：`triggerText`（默认 `Filters`，触发钮文案）、`closeText`（默认 `Close`，底部关闭钮）、`searchPlaceholder`、`searchLabel`、`advancedFilterText`（默认 `Advanced filter`，高级筛选文案：注入 combobox 触发钮文案与输入占位，也作高级筛选容器 sr-only 标题）、`minLabel`、`maxLabel`（数值区间占位与 aria-label）、`clearText`（date 段 DatePicker 内置清除钮的 aria-label）、`todayText` / `yesterdayText` / `thisMonthText` / `lastMonthText` / `thisYearText`（date 段快捷区间标签，默认英文 Today / Yesterday / This month / Last month / This year，用户定 2026-12-07）；FilterCombobox 自身文案走其 `texts`
- 槽位：`classNames` / `styles`：`{ root; trigger; count; drawer; panel; footer; close; section; sectionTitle; titleIcon; option; advanced }` 为自有节点——`root` 根容器（发 `data-disabled`）、`trigger` 触发钮、`count` 触发钮内激活数徽标、`drawer` 对象槽透传 Drawer 骨架的 `className` / `classNames` / `styles`（`stage` / `wrapper` / `drag` / `content`）、`panel` 面板字段栈容器、`footer` 面板底操作行、`close` 底部关闭钮、`section` 段容器（发 `data-field` / `data-type`）、`sectionTitle` 标题行（发 `id` 供枚举组 `aria-labelledby`）、`titleIcon` 图标盒、`option` 枚举选项行、`advanced` 高级筛选容器；`search` / `numberRange` / `date` 为内嵌控件透传槽（`{ className, fieldClassNames, classNames, styles }`，组件没有的键忽略），`combobox` / `comboboxDialog` 透传给 FilterCombobox；组合进来的 Drawer / Input / NumberRangeInput / DatePicker（date 槽经 `datePickerSkinProps` 整包注入含 `calendar` 子皮肤）/ FilterCombobox 外观由皮肤经这些槽注入
