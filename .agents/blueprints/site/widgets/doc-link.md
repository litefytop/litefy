# DocLink 文档导航链接件（app/components/doc-link.tsx）

- 层：界面域·交互件——站点内「文字导航链接」的统一装配件（用户定 2026-12-11 三定：以组件收口保证统一，hover 响应与行尾箭头不许各写各的）。
- 观感单挂 `typo-link`（主色、静置无下划线、hover 下划线、行尾导航箭头、不内折行，正本见 `ui/schemes/typography.md` 链接档观感），本件只做装配、不写观感类串；`className` 经 `cn` 并入，供消费方补字号档（如 `text-sm`）。
- 结构：薄封装 react-router `Link`，透传 `to` 与其余 props；不内置图标组件——箭头由 `typo-link` 的 `::after` 自带，本件与消费方都不得再手写 ArrowUpRight。
- 消费者：`RelatedComponents`（`site/widgets/related-components.md`）；新增站点件独立链接清单一律用它，不得手写链接观感类串。
