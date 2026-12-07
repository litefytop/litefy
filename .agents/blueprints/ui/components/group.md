# Group 骨架（app/ui/components/group.tsx）

- 职责：横向紧凑链接的兄弟控件簇的容器：只管结构与分组语义，连接外观归皮肤。
- 单件组件：只有一个原子件，不拆 `GroupRoot` + 组合件两层——导出仅 `Group`（用户定 2026-12-07：原子件不止一个时才拆零件再组合）。

## 行为 / 状态

- `Group` 渲染 `div role="group"`，`role` 可被消费方覆盖（`{...props}` 在 `role` 之后展开）。
- Props：`GroupProps` = `React.ComponentProps<"div">` 去掉 `className` 再补可选 `className`；`children` 原样透传，不替子件渲染零件。
- 无状态、无键盘接管、无 `data-*` 发射；子件保持各自的焦点环与激活行为。
- 不提供 `classNames` 槽：单件组件唯一类名入口是 `className`，避免槽位与皮肤根串互相顶替。

## 连接外观（归皮肤）

- 见 `skins/group.md`：圆角收编、接缝重叠、投影归外容器都写在皮肤根串上，骨架不感知。
