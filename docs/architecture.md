# UrbanSense 工程架构

用户从**数据采集、成果展示、研究协同**三个入口进入系统。切换模块时，应用保留同一张 Atlas 地图。企业图谱、采集观测和研究工具分别加载自己的工作区，空间分析沿用地图的视野与选中对象。

以下梳理依据 2026 年 12 月 14 日的工程快照。下列路径用于说明内部工程的模块分工。公开页面仅展示产品与设计思路，详见[授权声明](../LICENSE)。

## 从观测记录到地图

| 工程环节 | 实现位置 | 关键职责 |
| --- | --- | --- |
| 应用与导航 | `dashboard-ui/src/App.jsx`、`portfolio/navigation.js` | 组织三个入口，以及人机共融、气候适应、健康促进、城市活力四个领域。根据路由切换工作区，控制地图显隐。 |
| 采集任务 | `industry/urban/portfolio/worker.py`、`sources.py`、`chain_collectors.py` | 以产业数据为例，按来源执行采集轮次，将来源管理、采集处理和待分析任务分开。 |
| 采集观测 | `observatory/CrawlerObservatory.tsx`、`observatory/provider.ts`、`observatory/LatticeScene.tsx` | 通过 WebSocket 获取遥测，提供 HTTP 回退。WebGL 绘制动态场景，模拟模式另走独立的数据生成逻辑。 |
| 企业地理匹配 | `web/gei_enterprise.py`、`atlas/context/AtlasContext.jsx` | 将企业位置统一为 WGS84，在前端区分名称匹配的 POI、行政区中心与原始点位。名称匹配结果只能作为位置线索，不能据此认定企业总部。 |
| 路段地理匹配 | 道路匹配子工程的 `matcher/engine.py`、`core/road_resolve.py`、`integration/urban/mobility/road_observations.py` | 用 `RoadMatcher.match_many` 批量匹配道路折线，分开处理道路识别与路况观测。 |
| Atlas 空间查询 | 后端 `atlas/store.py`、`atlas/tile_cache.py`、`atlas/traffic_scope.py` | 按地理范围和缩放级别查询要素，生成与复用静态瓦片，提供城市路况覆盖信息。 |
| Atlas 地图渲染 | 前端 `atlas/UrbanAtlas.jsx`、`atlas/useAtlasEngine.js`、`atlas/picking.js` | 连接 MapLibre 地图、业务图层与选中对象。视野变化驱动请求调度，拾取结果进入详情面板。 |
| 成果展示 | `portfolio/SpatialResults.jsx`、`portfolio/PortfolioPage.jsx` | 将空间成果接入共享地图，提供成果目录和项目入口。 |

前端相对路径以 `dashboard-ui/src/` 为根，后端相对路径以 `backend/urban/` 为根。产业与道路匹配子工程单独标记。

## 为什么缩放时要改变查询范围

实时路网在较小比例尺下展示有归档的城市。放大到 14 级后，才按当前视野取回路段。这样可以避免在全国视图请求街道级明细。两种视图分别计算覆盖城市数与路段数，数值含义随尺度改变。

1. 前端 `atlas/context/AtlasAnalysis.jsx` 调用 `roadScope` 生成查询范围。`UrbanAtlas.jsx` 用同一模块的 `roadFeatures` 和 `roadSummary` 生成要素及摘要。历史回放与实时概览分开处理。
2. 地图引擎将相机变化交给 瓦片队列。多个图层等待同一请求时可各自取消，也可分别把缓冲区交给渲染线程。
3. 故障恢复 按来源安排重试。服务暂不可用时，先试取一块仍有用的瓦片。成功后，再恢复同一来源中仍在等待的瓦片。
4. 场景缓存 保留当前视野和重叠区的工作，按瓦片数和点数限制离开视野的缓存。短期读缓存 单独管理结构化结果。

[瓦片请求示意](https://fictivemotion.github.io/UrbanSense/#engineering)展示了两个图层请求同一块瓦片时，队列怎样合并请求、重试和读取缓存。

## 研究协同与 GIS

| 模块 | 实现位置 | 交互边界 |
| --- | --- | --- |
| 工作空间与共享资料库 | `collaboration/ResearchHub.jsx`、`collaboration/Workspace.jsx`，后端 `collaboration/library.py`、`collaboration/notes.py` | 工作空间、资料库和笔记共享研究入口。资料库负责文件管理，笔记保留独立的编辑逻辑。 |
| 会议记录 | `collaboration/MeetingCenter.jsx`，后端 `collaboration/meetings.py`、`collaboration/live_diarization.py` | 组织会议记录和发言人区分，支持回看会议内容。 |
| Harness 研究助手 | `urban/ResearchCenter.jsx`、`urban/HarnessControls.jsx`，后端 `research/agent.py`、`research/harness.py`、`collaboration/artifacts.py` | 会话管理、工作目录、工具调用和产物归档各有独立实现。工作区按会话管理文件和任务。 |
| RustGIS 集成 | `portfolio/GisWorkspace.jsx`，后端 `collaboration/gis_library.py`、`collaboration/gis_assistant.py` | 宿主与嵌入的 RustGIS 编辑器交换项目和主题信息，按版本读取成果。平台负责资料接入与助手交互，GIS 编辑能力来自 RustGIS。 |

采集器、服务配置、研究数据、账号资料及第三方工程均不在公开展示范围内。
