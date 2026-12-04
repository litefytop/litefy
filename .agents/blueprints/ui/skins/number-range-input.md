# NumberRangeInput 皮肤（app/ui/skins/number-range-input.tsx）

1. 根（字段框组）：不用 `fieldGroupBaseClasses` 的 `w-full max-w-[20rem]` 通栏档（抽屉面板内会溢出），自建紧凑帧——`flex w-fit min-h-control items-center gap-x-1 rounded-md border-frame border-border bg-background text-foreground shadow-frame focus-within:focus-ring px-2`；禁用换 `bg-disabled text-disabled-foreground cursor-not-allowed`（配 `border-border`）。
2. input：`w-[5ch] min-w-0 border-0 bg-transparent p-0 text-center font-field text-sm leading-5 text-foreground placeholder:text-inherit outline-none disabled:text-disabled-foreground`——宽度钉死 5 字符、文字居中；禁用换禁用前景。
3. 分隔符：`shrink-0 text-sm leading-5 text-foreground`，禁用换禁用前景。
4. 导出 `numberRangeInputSkinProps({ disabled })`：按禁用态解析成 `{ className, classNames: { input, separator } }` 供 Filter 经 `numberRange` 槽注入；组合导出 `numberRangeInputClasses`；专属令牌：无。
