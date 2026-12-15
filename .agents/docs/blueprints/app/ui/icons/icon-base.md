# icon-base 创建器（app/ui/icons/icon-base.tsx）

做什么：icon-base 创建器——职责（用户定 2026-12-11）：字形工厂与类型正本——`IconNode`（`[tag, attrs]` 元组）、`IconProps`（`React.ComponentProps<"svg">`）、`createIcon`（描边字形：`fill=none` + `stroke=currentColor` + `strokeWidth=2` + 圆头圆角，16×16 默认尺寸，`viewBox 0 0 24 24`）、`createFilledIcon`（填充字形：`fill=currentColor` + `stroke=none` + 单条 `path d`）。

## 步骤

1. 职责（用户定 2026-12-11）：字形工厂与类型正本——`IconNode`（`[tag, attrs]` 元组）、`IconProps`（`React.ComponentProps<"svg">`）、`createIcon`（描边字形：`fill=none` + `stroke=currentColor` + `strokeWidth=2` + 圆头圆角，16×16 默认尺寸，`viewBox 0 0 24 24`）、`createFilledIcon`（填充字形：`fill=currentColor` + `stroke=none` + 单条 `path d`）。
2. 无障碍：无 `children` 且未带 `aria-label` / `aria-labelledby` 时自动 `aria-hidden="true"`——纯装饰字形不进可访问树；带标签时保留语义。
3. 位置理由：字形文件与 `icons/index.tsx` 都要工厂，工厂若留在 `icons/index.tsx`，每个字形文件都会反向拖入整库；单独成文件后，一个字形 = 工厂（约 1.1KB）+ 自身一行。
4. 字形文件只准 `import { createIcon }`（或 `createFilledIcon`）`from "./icon-base"`，不得 import `./icons`。
5. 专属令牌：无。
