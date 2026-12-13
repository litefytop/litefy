# Upload 骨架（app/ui/components/upload.tsx）

做什么：文件选取：点击或拖放取文件，经 accept、maxSize 与数量校验后交付回调，并把拒绝结果显示在自身。

## 步骤

### 行为 / 状态

- 导出组合 `Upload` 与原子件 `UploadRoot`、`UploadDropzone`、`UploadHiddenInput`（固定 `type=file`）；类型 `UploadItem { uid, file, signal }`、`UploadReject { file, reason: "accept" | "maxSize" | "maxCount", message }`、`UploadActions { remove, clear }`
- 输入：隐藏 input（`tabIndex=-1`、`aria-hidden`）承接点击，change 读完即清空 `value` 以便同文件重选；`multiple` 默认 false，为 true 时隐藏 input 带 `multiple`，为 false 时浏览器文件对话框限定单选
- 数量上限：单选（`multiple=false`）的容量是**总量 1**——已持有一个时，新到的合法文件**替换**旧文件：中止旧 controller 并回调 `onFileRemove(旧 uid)` 后接收新文件，替换本身不产生拒绝项；多选容量为 `maxCount` 累计总量，剩余 = `maxCount − 已持有数`，`maxCount` 缺省视为不限，用尽时以 `maxCount` 原因拒绝，message 为 `Exceeds max count of <n>`
- 单次多文件：单选只取首个进校验并替换，其余整批丢弃、只发一条拒绝（reason `maxCount`，message `Only one file allowed, extra files were discarded`，不列文件名）；多选整批进校验
- 校验顺序 accept → maxSize → 数量：accept 按逗号拆分，`.ext` 比文件名后缀、`type/*` 比 MIME 前缀、其余精确比 MIME（均小写）；`maxSize` 仅在 `file.size >` 时拒；通过项各建 `AbortController`，uid 形如 `upload-N`
- 拒绝回执：每次校验把本批拒绝结果写入内部状态并替换上一批（空批次即清空），在 dropzone 之下渲染一行 `role="alert"` 文本，多条以 ` · ` 连接；`remove` / `clear` 一并清空该行；调用方拿到的 `onFilesRejected` 与这行文案同源，仍可自行渲染
- 回调：`onFilesAccepted` / `onFilesRejected` 各自仅在非空时调用；`remove(uid)` 中止并回调 `onFileRemove`，`clear()` 中止全部，卸载时同样中止全部
- 拖放：`dragenter` 计数 +1、`dragleave` 计数 −1，归零才清 dragging 并回调 `onDragLeave`；`dragover` / `drop` preventDefault；disabled 时拖放、键盘、input change 与 dropzone 点击均由 JS 阻断，不调用隐藏 input 的 click；拖入多文件与选择多文件同走上述校验
- 无障碍：dropzone `role="button"`，`tabIndex` 为 0（disabled 时 −1），`Enter` / `Space` 触发选取；`aria-disabled`、`data-dragging`、`data-disabled`；拒绝行 `role="alert"`
- 缺省子内容为 label + hint 两行文案，传 `children` 整体替换；动作经 `actionsRef` 暴露
- 槽位：`classNames.dropzone/hiddenInput/label/hint/reject`；`styles.dropzone/hiddenInput`；classNames 全为 string
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：隐藏 input 原生 disabled，dropzone 输出 `aria-disabled` / `data-disabled` 且 `tabIndex=-1`；皮肤用 `mergeSlots` 完整替换 dropzone/hint 正常类串，保留布局并显式禁用色与 `cursor-not-allowed`
