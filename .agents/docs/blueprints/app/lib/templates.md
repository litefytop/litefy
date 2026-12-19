# 模板页文案目录（app/lib/templates.ts）

做什么：模板展示页的数据正本——每张模板页的标题 / 描述（双语）/ 分类 / 缩略形态（page 或 panel）与分块 `parts`，外加九个分类筛选项；纯数据，零逻辑。

## 步骤

1. `TEMPLATE_COPY`：键 = 模板 slug（bento-grid、app-shell、conversation-sidebar、docked-sidebar 等），`desc` 双语一段话讲清版式结构；`thumb` 答缩略呈现——page 为 64rem 桌面画布、panel 为面板原尺寸；`category` 必须命中 `TEMPLATE_CATEGORIES` 中的非 all 档。
2. `TEMPLATE_CATEGORIES`：all / layout / sidebar / dashboard / table / content / settings / marketing / auth 九档筛选，value + 双语名；`layout` 只收纯布局页，`sidebar` 收应用外壳三形态（折叠侧栏 app-shell / 会话条目侧栏 conversation-sidebar / 不折叠侧栏 docked-sidebar（侧栏导航用 TreeList 常显）），`dashboard` 只收看板，`table` 收筛选表格（filter-table）。
3. 边界：本文件不渲染（渲染归模板展示页），新增模板页先登记这里。