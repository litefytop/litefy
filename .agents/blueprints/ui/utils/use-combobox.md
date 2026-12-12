# useCombobox 键盘高亮内核（app/ui/utils/use-combobox.ts）

1. 职责：输入框驱动的列表导航薄封装——把 `useListBoxNavigation`（components/listbox）的能力接到 `input` 的 `onKeyDown` 上，自身不再实现箭头 / 确认逻辑（用户定 2026-12-12：全库一套内核）。
2. 行为：`open` 为假或列表为空直接返回；空格放行不转发（输入框要能打空格），其余按键原样交给内核——ArrowDown / ArrowUp 环绕、跳禁用，Enter 有高亮且未禁用才 `onSelect(item, index)`。
3. `reset` 清高亮（面板关闭即调用）；`setHighlightIndex` 直出内核的受控口（`Dispatch<SetStateAction<number | null>>`）；高亮项以原始索引记，滚动由 ListBox 自答。
4. 消费方：Combobox、Command（`open` 恒真）；安装与 API 正本为 `content/docs/utils/use-combobox.zh.mdx`。
