# 站点日志

只记文档站自身的变更：页面、路由、壳层、导航、站点样式与构建接线。组件与方案源码归组件日志 `changelog/ui.md`，CLI 归 `changelog/cli.md`，施工前的目标态归 `.agents/blueprints/`。最新在最上，按日期小节，只写已经做完的事，不写计划与待办。跨年后把旧年小节原样移入 `changelog/site/<year>.md`，只迁不删；不按文件个数轮替。

## 2027-01-01

- 组件页安装卡悬停不卡页面滚动（用户反馈 2027-01-01）：CLI 页签的 `PackageManagerTabs` 列表容器去掉 `overscroll-contain`，内容无需滚动或滚到边界时滚轮继续交给文档页主滚动容器，鼠标停在安装模块内也能正常上下滚动页面；蓝图 `package-manager-tabs` 同步该约束，列表自身的纵向滚动兜底保留。

