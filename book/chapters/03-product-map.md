---
part: "Part 1: 认识 Cloudflare"
partEn: Meet Cloudflare
number: "03"
title: Cloudflare 的开发者产品地图
enTitle: The Developer Product Map
summary: 不必一口气学完所有产品。先知道每个组件解决什么问题，才能读懂 Cloudflare 这套平台真正的拼法。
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
  - label: Cloudflare Workers AI
    url: https://developers.cloudflare.com/workers-ai/
  - label: Cloudflare Vectorize
    url: https://developers.cloudflare.com/vectorize/
  - label: Cloudflare Agents SDK
    url: https://developers.cloudflare.com/agents/
---

如果你第一次进 Cloudflare 文档，很容易被产品名淹没。Workers、Pages、R2、D1、Durable Objects、Queues、Vectorize、Workers AI、AI Gateway、Agents SDK，一眼看过去像一整面货架。

真正高效的学法，不是挨个背定义，而是先问一句：我现在需要的是入口、计算、数据，还是 AI 组件？

### 03.1 先抓住 4 条主线

可以把 Cloudflare 的开发者平台先压成 4 条主线：

| 主线 | 先看什么 | 解决什么问题 |
|---|---|---|
| 入口与部署 | Pages、DNS、Cache | 站点和应用怎么接进来、怎么分发 |
| 计算 | Workers、Pages Functions | 逻辑跑在哪里 |
| 数据 | R2、D1、Durable Objects | 文件、关系数据、状态协调放哪里 |
| AI | Workers AI、Vectorize、Agents SDK | 推理、检索、状态化 agent 怎么落地 |

这四条线能覆盖绝大多数独立开发者的起步需求。

### 03.2 从 Pages 和 Workers 开始最顺

Pages 很适合从前端或内容站切进去。你接一个 Git 仓库，先把站点发布出去；如果后来需要动态逻辑，再慢慢把 Functions 或 Workers 接上。

Workers 则是更像平台中枢的那个产品。官方把它定义成全球网络上的 serverless 平台，这个定位很准确。你需要处理请求、调用外部服务、读绑定、做 API、写边缘逻辑时，Workers 往往都是主舞台。

### 03.3 数据层不要混着理解

R2、D1 和 Durable Objects 看起来都像“存数据”，但它们处理的是三种完全不同的问题。

- R2：对象存储。最适合文件、图片、音视频、导出包这类非结构化数据。
- D1：轻量关系数据。官方强调的是 SQLite 语义和 many-small-databases 的横向模式。
- Durable Objects：状态协调层。它最值钱的地方不是“存”，而是“把同一份状态和同一类并发放到一个地方协调”。

很多人第一次上 Cloudflare 会犯一个错误：把 Durable Objects 当成数据库，把 D1 当成所有场景通吃的主库。更好的理解是，D1 负责轻关系数据，DO 负责需要强协调的在线状态，R2 负责文件和大对象。

### 03.4 AI 栈已经成形了

Cloudflare 这两年的变化很明显：它不再只是在“给 AI 应用做边缘托管”，而是在补自己的 AI 基础栈。

官方文档里，Workers AI 负责推理，Vectorize 负责向量检索，Agents SDK 则直接把“有状态 agent”这件事放到了 Durable Objects 之上。这个组合很关键，因为它意味着你可以在一个平台里把请求入口、推理、记忆、实时连接和调度串起来。

这条路线对做 AI 应用的人非常有吸引力。不是因为它什么都做到了极致，而是因为它把“边缘入口 + 推理 + 状态”放到了同一个部署平面里。

### 03.5 建议的学习顺序

如果你想用最少时间理解 Cloudflare，可以按下面的顺序：

1. Pages：先理解接入和发布。
2. Workers：理解边缘执行模型。
3. R2 + D1：补齐最常见的数据需求。
4. Durable Objects：理解状态协调。
5. Workers AI + Vectorize + Agents SDK：最后再补 AI 主线。

这个顺序有一个好处：你先会用，再会组合。Cloudflare 最大的价值本来就不在单品，而在组合。
