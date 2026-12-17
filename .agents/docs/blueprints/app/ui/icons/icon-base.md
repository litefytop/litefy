# icon-base 创建器（app/ui/icons/icon-base.tsx）

做什么：字形工厂与类型正本——`IconNode`（`[tag, attrs]` 元组）、`IconProps`（`React.ComponentProps<"svg">`）、`createIcon`（描边字形：`fill=none` + `stroke=currentColor` + `strokeWidth=2` + 圆头圆角，16×16 默认尺寸，`viewBox 0 0 24 24`）、`createFilledIcon`（填充字形：`fill=currentColor` + `stroke=none` + 单条 `path d`）。

## 步骤

1. 导出：同「做什么」。
2. 无障碍：无 `children` 且未带 `aria-label` / `aria-labelledby` 时自动 `aria-hidden="true"`；带标签时保留语义。
3. 字形文件只准 `import { createIcon }`（或 `createFilledIcon`）`from "./icon-base"`，不得 import `./icons`（不存在）。
4. 专属令牌：无。