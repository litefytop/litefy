# Upload 皮肤（app/ui/skins/upload.tsx）

做什么：Upload 皮肤——纯定位盒（`relative`）+ 纵向排（`flex` 列向、间距走间距刻度，分投放区与拒绝提示行两段）；隐藏 input 是被投放区点击的真 `type=file`（off-screen 车道：裁切隐藏）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [upload](../components/upload.md) — 使用其 `Upload`、`UploadProps`

## 步骤

1. 壳：纯定位盒（`relative`）+ 纵向排（`flex` 列向、间距走间距刻度，分投放区与拒绝提示行两段）；隐藏 input 是被投放区点击的真 `type=file`（off-screen 车道：裁切隐藏）。
2. 投放区：边框盒形态——`rounded-md border-solid border-frame border-border bg-background` 底配 `text-foreground`（与 input / select 同例：控件静置面一律归 background，见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`），`py-8 px-6` 居中排 + `gap-1.5`，`text-sm`；hover 与拖拽悬停（`data-[dragging=true]`）吃 `accent` 背景档（并写它的配对前景 `accent-foreground`）；键盘焦点（`focus-visible`）挂方案环；禁用按 `data-[disabled=true]` 选择独立禁用类串，使用禁用色与 `cursor-not-allowed`，不挂 hover / dragging 类；动作由原生 disabled 阻断。文件列表归 demo 拼装（无框行：上传中铺 Progress、完成后文件名点击经 blob URL 新窗口预览、删除为 X 图标钮），不进本件。
3. label 行：`text-sm` + `control-label`；hint 行：`text-xs` + `font-field` + `foreground`；拒绝提示行：`text-xs` + `font-field` + `destructive-independent` 文字色，落投放区之下，骨架仅在存在拒绝项时渲染；dropzone 的 hover 与拖入态只铺 `bg-accent` 背景档（文字色保持 `foreground`），禁用态仍用独立禁用类串。
4. 专属令牌：无。
（neo 阴影）投放区盒挂 shadow-frame——可交互件必有阴影，minimal 无此工具类不渲染。
