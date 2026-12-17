# 模板页文案目录（app/lib/templates.ts）

做什么：模板展示页的数据正本——每张模板页的标题 / 描述（双语）/ 分类 / 缩略形态（page 或 panel）与分块 `parts`，外加七个分类筛选项；纯数据，零逻辑。

## 步骤

1. `TEMPLATE_COPY`：键 = 模板 slug（bento-grid、f-pattern 等），`desc` 双语一段话讲清版式结构；`thumb` 答缩略呈现——page 为 64rem 桌面画布、panel 为面板原尺寸。
2. `TEMPLATE_CATEGORIES`：all / layout / dashboard / content / settings / marketing / auth 七档筛选，value + 双语名。
3. 边界：本文件不渲染（渲染归模板展示页），新增模板页先登记这里。