# Combobox 骨架（app/ui/components/combobox.tsx）

- 职责：输入联想选择器，本地静态过滤或远程分页搜索。
- 结构与 FilterCombobox 同构（进阶/基础版关系）：字段组容器（`PickerRoot` 承担，字段框外观归皮肤）+ 前缀槽 `leading`（缺省 `Search` 图标，传 `null` 不渲染）+ 裸输入框（装饰不内嵌，外观全在容器）+ `trailing` 后缀槽；候选面板锚定容器，`matchPanelWidth` 缺省 `true` 锁容器宽度；`invalid` 落输入框 `aria-invalid` 并由 Picker 映射容器 `data-invalid`。

## 行为 / 状态

- 数据源二选一：`options`（本地）或 `fetcher`（远程）；未传 fetcher 时使用返回空的 noopFetcher
- 本地过滤：option 与 keyword 均做去空白 + 小写归一化后 `includes` 匹配，空关键字返回全部
- `disabled` 经 props 透传 Picker（输入框原生禁用、根输出 `data-disabled` / `aria-disabled`、open 强制关闭且 JS 拒绝打开；不挂 inert）；皮肤完整替换字段组与输入框正常类串，保留布局并显式禁用色与 `cursor-not-allowed`
- 远程：`useRemotePagination`（utils/use-remote-pagination）按 `{ page, size, keyword }` 拉取 `{ list, total }`；挂载且有 fetcher 时先 `search("")` 拉首屏；ListBox 滚动到底且 `hasMore && !loading` 时 `loadMore()`
- 默认 `pageSize=20`、`debounceMs=300`
- 值受控（`value` + `onValueChange`）或 `defaultValue`（默认 ""）；`commit` 统一写值、触发 `onValueChange` + `onCommit`、关闭面板并 `reset()`
- 输入法保护：组合输入期间仅更新内部值，不触发 `onValueChange` 与搜索；组合结束后用最终文本补偿触发；原生 `onCompositionStart/End` 透传
- 键盘导航与高亮由 `useCombobox`（utils/use-combobox）提供；面板关闭即 `reset()`
- 指针接管高亮（用户定 2026-12-11，高亮单源）：ListBox 接 `onItemMouseMove`，指针在行上移动把同一个 `highlightIndex` 挪过去，值相同不写（禁用行由 ListBox 骨架拦截）；键盘与指针不会各亮一行，皮肤因此只写 `data-[highlighted=true]` 一条颜色道（skins/combobox.md 第 6 条）
- 消费方 `onKeyDown` 先行、`preventDefault` 则跳过列表键（Picker 同款链式）
- 组合 `Picker` + `ListBox`：Picker 管开关与输入框，容器即字段组；`leading` 缺省 `Search` 图标——聚焦即弹候选面板，图标仅示意；与 Select（常驻下拉箭头 trailing）靠 trailing 缺省区分；`invalid` 映射 `aria-invalid`
- `empty` 缺省文案：fetcher 加载中为 "Loading..."，否则 "No data"
- ListBox 的 `getKey` 为 `${item}-${index}`；`classNames.item` 优先于 `classNames.list.item`
- 面板内 ListBox 下方渲染固定键盘提示 footer（aria-hidden 装饰行，语义由真实键行为自答）：键帽 `↑` `↓` 配 "Move"、`↵` 配 "Select"、`esc` 配 "Close"（缺省英文文案，Command footer 同款惯例），键帽节点发 `data-hint-key`；外观由皮肤 `footer` / `hint` / `hintKey` 槽着装（skins/hint.md 车道）
- 槽位：`classNames: panel / item / input / trailing / leading / list / footer / hint / hintKey`（panel 映射 Picker 的 popover，leading/trailing 映射 Picker 的前后缀包装）、`styles: panel / item`；`leading` 为内容槽（缺省 `Search` 图标，传 `null` 不渲染）
