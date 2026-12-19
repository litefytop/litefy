# 指南命令参考栅格（app/components/guide-commands.tsx · GuideCommands）

做什么：安装页「命令参考」的双列卡片栅格——每条 `litefy` 子命令一张卡：等宽命令名、一句用途、`PackageManagerCard` 命令条与可选选项清单；根挂 `not-typography`。

## 组合

- [package-manager-card](./package-manager-card.md) — 使用其 `PackageManagerCard`（传 `className="my-0"`）

## 步骤

- 层：界面域·壳层（嵌在指南正文的版式件）；MDX 注册见 [mdx](./mdx.md)。
- props：`items: { name, body, command?, options?: { flag, label }[] }[]`。
- 栅格：`not-typography my-6 grid gap-4 md:grid-cols-2`。
- 每卡：`card flex min-w-0 flex-col gap-3 bg-card p-5 text-card-fg`；标题 `<h3 class="m-0 font-mono text-base font-semibold">litefy {name}</h3>`（`name` 含参数占位如 `add [components...]`）→ 用途 `text-sm leading-6 typo-secondary` → 可选 `PackageManagerCard command={command} className="my-0"` → 可选选项 `<dl>`（`m-0 flex flex-col gap-1.5 border-t border-border pt-3`；每项 `flex items-baseline gap-x-2 text-xs leading-5`，`dt` 等宽加粗且 `shrink-0`，`dd` `m-0 min-w-0 typo-secondary`）。
- 选项只列标志与一句短说明，不摆 Usage / Options 帮助文本代码块。
- 静态卡无 hover；文案由 MDX 传入，组件不内置语言分支。