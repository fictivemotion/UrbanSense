# UrbanSense

**城市时空智能感知与环境交互平台　/　让一张地图承载团队研究**

[产品设计与界面导览](https://fictivemotion.github.io/UrbanSense/)　·　[观看产品实录](https://fictivemotion.github.io/UrbanSense/#film)　·　[系统架构](docs/architecture.md)

> **仅供展示 · 保留所有权利**　欢迎在线浏览和观看实录。未经书面授权，不得复制、使用、修改或分发本项目的自有源码及原创素材。详见[授权声明](LICENSE)。

在人文地理研究中，我经常需要把地图上的空间形态、不同时间的观测和人的实际感受放在一起理解。它们描述同一片街区，却常常散在不同工具里。每次切换，研究者都要重新定位，向协作者解释分析依据。

我把**地点和时间**作为工作空间的共同线索。研究者从一张地图出发，借助 AI 找到相关材料，再把判断依据、分析方法和地图工程留给团队。下一位协作者可以沿着已有结果继续追问。

<a href="https://fictivemotion.github.io/UrbanSense/#film"><img src="assets/cover.jpg" width="100%" alt="UrbanSense 产品实录，点击播放"></a>

**我的工作**　独立负责需求梳理、信息架构、地图交互与原型验收，借助 AI 编程工具完成 React 前端与 Python 后端的集成及云端部署。

## 围绕研究对象组织工作

同一座城市，做区域比较时需要看整体分布，解释差异时又要回到街区、道路和建筑。UrbanSense 让研究者在不同尺度间移动，按当前位置与时间对照观测和专题指标。切换分析任务时，地图保留视野与选中对象，研究思路可以延续下去。

[![南京清凉山公园、周边道路建筑和属性面板](assets/nanjing.webp)](https://fictivemotion.github.io/UrbanSense/#view-aoi)

## 让 AI 参与研究过程

我希望研究者提出问题时，可以直接利用项目里已有的资料和工作进展。研究助手将复杂问题拆成多个检索任务，调度智能体并行查找线索，把分析结论与原始出处关联。研究者能沿引用返回原文，判断材料是否支持结论，再把方法、笔记和地图工程放回项目中。

| [AI 研究助手](https://fictivemotion.github.io/UrbanSense/#view-harness) | [研究笔记](https://fictivemotion.github.io/UrbanSense/#view-notes) |
| --- | --- |
| ![结合项目资料讨论研究方法，使用示例对话](assets/harness.webp) | ![将分析方法写入团队研究笔记](assets/notes.webp) |
| 在同一会话里追问资料来源和比较口径。 | 记录观察条件、方法和判断依据，供团队继续使用。 |

## 让地图始终是视觉主体

地图和关系图谱构成主画面。深色半透明玻璃承载导航，浅色磨砂面板承载需要细读的资料。边缘高光与背景虚化划分层次，底图颜色自然透出。工具按需展开，图层随尺度变化，研究者既能看清当前对象，也能知道它处在怎样的环境里。

| [杭州 · 建筑用途](https://fictivemotion.github.io/UrbanSense/#view-atlas) | [舟山 · 街区形态](assets/zhoushan.webp) |
| --- | --- |
| ![用颜色表达模型推断的建筑用途](assets/hangzhou.webp) | ![用建筑体量和街道留白展示空间结构](assets/zhoushan.webp) |

## 团队怎样协作

观测人员维护资料来源，研究者对照位置与专题指标，项目成员把方法和后续安排同步到同一工作空间。每个人都能看到研究从何处开始、做过哪些判断、还有什么值得查证。

| [团队日历](https://fictivemotion.github.io/UrbanSense/#view-calendar) | [共享资料库](https://fictivemotion.github.io/UrbanSense/#view-library) |
| --- | --- |
| ![工作空间月历](assets/calendar.webp) | ![团队主题资料夹](assets/library.webp) |
| 把外业与分析排入日历，从[今日清单](https://fictivemotion.github.io/UrbanSense/#view-today)接着工作。 | 按项目组织资料，在 GIS 编辑器的[数据源视图](assets/sources.webp)继续使用。 |

## 从城市尺度到一座公园

[在线导览](https://fictivemotion.github.io/UrbanSense/#guide)支持切换城市、按主题浏览界面和观看视频片段。可直接跳到[南京公园边界](https://fictivemotion.github.io/UrbanSense/#film-16)与[合肥夜间地图](https://fictivemotion.github.io/UrbanSense/#film-27)，或[观看完整实录](https://fictivemotion.github.io/UrbanSense/#film)。

## 从采集状态到专题分析

| [城市观测](https://fictivemotion.github.io/UrbanSense/#film-9) | [产业关系图谱](https://fictivemotion.github.io/UrbanSense/#film-35) |
| --- | --- |
| [![采集中心模拟界面](assets/observatory.webp)](https://fictivemotion.github.io/UrbanSense/#view-observatory) | [![从产业关系回到原始线索](assets/chain.webp)](https://fictivemotion.github.io/UrbanSense/#view-chain) |
| 了解观测资料的来源和更新状态。 | 从产业关系回查活动记录与相关依据。 |
| **[公园感知评估](https://fictivemotion.github.io/UrbanSense/#film-40)** | **[RustGIS 空间工作台](https://fictivemotion.github.io/UrbanSense/#view-gis)** |
| [![城市样本的专题分级和距离梯度](assets/park.webp)](https://fictivemotion.github.io/UrbanSense/#view-parks) | [![滨水街区的样线和观察点](assets/gis.webp)](https://fictivemotion.github.io/UrbanSense/#view-gis) |
| 对比不同区域和时期的感知指标。 | 在[工作台导览](https://fictivemotion.github.io/UrbanSense/#view-gis)中对照观测点与地图图层。 |

## 一次研究怎样继续下去

[从分析回到项目资料](https://fictivemotion.github.io/UrbanSense/#film-59)　·　[查看团队共享空间](https://fictivemotion.github.io/UrbanSense/#film-64.52)　·　[查看昼夜场景与成员入口](https://fictivemotion.github.io/UrbanSense/#view-entrance)

## 工程实现

我把城市研究中的观察习惯转化为交互和加载规则。缩小时优先看全局分布，放大后再读取街道细节。视野移动时保留重叠区域可复用的数据，把加载优先级留给当前画面。

前端采用 React、TypeScript、MapLibre 与 WebGL，Python 服务处理观测记录、空间查询和协作资料。详见[工程架构](docs/architecture.md)、[瓦片请求示意](https://fictivemotion.github.io/UrbanSense/#engineering)和[性能复测记录](docs/field-notes.md)。

---

画面来自实际产品。地图采用引擎截图与缓存瓦片，建筑用途含模型推断，高度含估计数据。观测、产业关系、评分、研究对话和日程使用示例数据。GIS 画面中的滨水街区为合成示例。

地图 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)、Overture Maps、Natural Earth。建筑与高度数据包括 CBMF、GlobalBuildingAtlas、CNBH-10m、GHSL。GIS 编辑能力来自 RustGIS。详见[素材与工程边界](docs/field-notes.md)。
