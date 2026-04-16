---
part: "Part 5: 架构、成本与运维"
partEn: Architecture, Cost, and Operations
number: "17"
title: Cloudflare 上常见的 4 种应用拼法
enTitle: Four Common Application Shapes on Cloudflare
summary: 先看你的应用是哪一种形状，再决定 Pages、Workers、R2、D1、Durable Objects、Queues、Workflows 怎么拼。
sources:
  - label: Cloudflare Workers
    url: https://developers.cloudflare.com/workers/
  - label: Cloudflare Pages
    url: https://developers.cloudflare.com/pages/
  - label: Cloudflare R2
    url: https://developers.cloudflare.com/r2/
  - label: Cloudflare D1
    url: https://developers.cloudflare.com/d1/
  - label: Cloudflare Durable Objects
    url: https://developers.cloudflare.com/durable-objects/
  - label: Cloudflare Queues
    url: https://developers.cloudflare.com/queues/
  - label: Cloudflare Workflows
    url: https://developers.cloudflare.com/workflows/
---

很多人学 Cloudflare 的顺序是反的：先背产品名，再问自己该把什么放进去。更顺的办法不是先选工具，而是先看应用形状。形状对了，拼法就顺；形状不对，单个产品再强也会被你用得很拧巴。

### 17.1 先看主表

| 形状 | 定位 | 最适合 | 不适合 | 常见组合 | 最容易误解 |
| --- | --- | --- | --- | --- | --- |
| 站点先上线，逻辑后补 | 先把页面和内容发出去，再慢慢加功能。 | 文档站、活动页、博客、控制台、营销站。 | 一开始就要复杂后端编排的系统。 | Pages + Workers。 | Pages 不只是静态托管，但也不是“必须先搭完整后端”。 |
| 边缘 API + 轻量数据 | 用一个离用户近的接口层把业务跑起来。 | 轻 SaaS、内容后台、自动化工具、带登录的产品页。 | 重事务、重写入、长事务系统。 | Workers + D1 + R2。 | Workers 不是数据库，D1 也不是缓存层。 |
| 文件和资源分层 | 把对象、前台资源和业务逻辑分开。 | 图片、附件、导出包、媒体分发。 | 把所有东西塞进一个后端。 | Pages + R2 + Workers。 | R2 不是关系数据库。 |
| 状态和并发收口 | 把一份状态交给一个可协调的地方。 | 聊天、协作、房间、计数、锁、会话协调。 | 纯无状态请求处理。 | Workers + Durable Objects。 | Durable Objects 不是“另一个存储桶”，而是状态协调原语。 |

### 17.2 这四种拼法到底解决什么

Cloudflare 真正擅长的，不是把所有后端问题都变轻，而是把“入口、分发、文件、状态、异步”拆到各自更合适的位置。

- Pages 负责把站点和前台先发出去。
- Workers 负责请求处理、API、鉴权、聚合和胶水逻辑。
- R2 负责对象、附件、导出包和大文件。
- D1 负责轻量关系数据。
- Durable Objects 负责串行化状态和并发协调。
- Queues 负责把慢任务移出主请求。
- Workflows 负责把多步骤流程接住并记住进度。

真正有价值的不是“我能不能把全部产品都接上”，而是“我有没有把每一层都放到最合适的位置”。

### 17.3 什么时候该拆，什么时候别拆

| 场景 | 该怎么做 | 不该怎么做 | 原因 |
| --- | --- | --- | --- |
| 页面更新频繁，但逻辑很少 | 先用 Pages。 | 先上完整后端再发站。 | 你大概率只是需要更快上线。 |
| 接口很多，但每次只改少量状态 | Workers + D1。 | 一上来就做一套重后端。 | 边缘 API 能减少链路厚度。 |
| 文件读写占比高 | R2 单独放。 | 把文件和业务表混在一起。 | 文件和结构化数据不是一类东西。 |
| 状态有并发冲突 | Durable Objects 收口。 | 试图用多个无状态函数抢同一份状态。 | 这里要的是协调，不是平均分布。 |
| 有慢任务、重试、回调、多步骤 | Queues 或 Workflows。 | 让主请求一直等。 | 慢任务不该把主链路拖住。 |

### 17.4 和相邻产品的关系

最容易混淆的几组关系，可以直接记成一句话。

- Workers vs Pages：前者是运行时，后者是发布面。
- D1 vs Durable Objects：前者更像轻量关系数据库，后者更像状态协调原语。
- KV vs Durable Objects：前者适合读多写少的边缘配置，后者适合必须串行化的状态。
- Queues vs Workflows：前者负责传消息，后者负责跑流程。

### 17.5 常见误解

很多人会把 Cloudflare 理解成“把一切都边缘化”。这句话只对一半。

它更准确的意思是：你可以把适合入口和分发的东西放到边缘，把适合协调和持久化的东西放到更合适的原语上。不是所有东西都要上边缘，也不是所有东西都应该留在传统后端。

> 核心建议：先按应用形状选拼法，再按产品能力做微调。不要反过来。
