# unstyled-warning 骨架未上皮肤告警（app/ui/utils/unstyled-warning.ts）

做什么：开发期一次性提醒——骨架组件在没有任何皮肤类串时被渲染，说明消费方多半直接引了 `components/` 骨架或忘了套皮肤。

## 步骤

1. `warnUnstyled(name, className)`：只在非生产环境（`process.env.NODE_ENV !== "production"`）生效；`className` 为空或纯空白时，按组件名去重后 `console.warn` 一条英文提示（提示改从 `@/ui/litefy/skins` 导入成品或传入皮肤类串）；已有类串时静默（皮肤层恒传类串）。
2. `resetUnstyledWarnings()`：清空去重表，供测试重置。
3. 零 DOM、零 React 依赖；顶层 `Set` 用 `/* @__PURE__ */` 标注保持可摇树。
4. 接入方式：骨架组件渲染时调用 `warnUnstyled("<Name>", className)`；首期接入 Button 与 Input 两个常用骨架，其余随改动接入。