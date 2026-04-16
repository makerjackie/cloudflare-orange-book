---
part: "Part 1: 认识 Cloudflare"
partEn: Meet Cloudflare
number: "03"
title: Cloudflare 的产品地图、产品关系和学习顺序
enTitle: The Developer Product Map
summary: Cloudflare 产品很多，但最省力的学法不是背目录，而是先按入口、计算、数据、异步和 AI 去分层。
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
  - label: Cloudflare KV
    url: https://developers.cloudflare.com/kv/
  - label: Cloudflare Queues
    url: https://developers.cloudflare.com/queues/
  - label: Cloudflare Workflows
    url: https://developers.cloudflare.com/workflows/
  - label: Cloudflare Workers AI
    url: https://developers.cloudflare.com/workers-ai/
  - label: Cloudflare Vectorize
    url: https://developers.cloudflare.com/vectorize/
  - label: Cloudflare Agents SDK
    url: https://developers.cloudflare.com/agents/
---

判断先放前面：Cloudflare 的正确学法不是背产品名，而是先分清入口、计算、数据、异步和 AI 这几层各管什么。

| 产品 | 先看它的原因 | 最容易混淆 | 先学到什么程度就够 |
| --- | --- | --- | --- |
| Pages | 先把站点发出去 | Workers | 知道它适合静态发布和前端全栈站点。 |
| Workers | 先补一层请求处理 | Pages Functions | 知道它是通用运行时，不是数据库。 |
| R2 | 先解决文件和对象存储 | D1 | 知道它放 blob，不放关系查询。 |
| D1 | 先解决轻量关系数据 | Durable Objects | 知道它是 SQLite 语义数据库，不是协调层。 |
| Durable Objects | 先解决串行化状态 | KV | 知道它负责强一致协调，不是大容量存储。 |
| KV | 先解决低延迟配置和缓存 | D1 | 知道它是最终一致，不是事务库。 |
| Queues | 先把慢任务移出主请求 | Workflows | 知道它负责可靠消息投递，不负责完整流程状态。 |
| Workflows | 先做长流程和重试 | Queues | 知道它负责持久化步骤，而不是简单投递。 |
| Workers AI / Vectorize / Agents SDK | 先把 AI 栈串起来 | 单纯模型 API | 知道推理、检索、状态 agent 分别在哪一层。 |

### 先抓住五条主线

Cloudflare 的开发者平台可以先压成五条线来看。

- 入口与发布：Pages、DNS、Cache
- 计算：Workers、Pages Functions
- 数据：R2、D1、Durable Objects、KV
- 异步：Queues、Workflows
- AI：Workers AI、Vectorize、Agents SDK

这样看，很多产品突然就不散了。你不用先学完整个平台，只要先知道每一类在解决什么问题。

### 这张图怎么用

别拿它当考试提纲。它的作用是帮你在真正要做事的时候少走弯路。

### 先学 Pages 和 Workers

如果你是从前端、内容站或者小应用切进来，Pages 往往是更轻的起点。它适合先把站点发出去，再慢慢加动态逻辑。

Workers 则更像平台中枢。它的价值不在于“跑一段 JS”这么简单，而在于它站在流量入口旁边，能直接接请求、接绑定、接存储、接外部 API。很多边缘逻辑、API 门面和轻量业务处理，最终都会绕到它这里。

### 数据层别混着理解

R2、D1、Durable Objects 这三个名字经常被新手混成“都是存东西”。其实它们处理的是完全不同的问题。

- R2 更像对象存储，适合文件、图片、音视频和导出包。
- D1 更像轻量关系数据库，适合结构化数据和没那么重的业务表。
- Durable Objects 更像状态协调点，重点不是“存多少”，而是“把同一份在线状态和并发收在一起处理”。

很多人第一次上 Cloudflare 会把 D1 当万能主库，把 Durable Objects 当数据库来用。这个理解通常会在后面吃亏。它们不是谁替谁，而是各管一段。

### AI 栈已经连起来了

Cloudflare 这几年最明显的变化，是它开始把 AI 相关能力串成一条路。

Workers AI 负责推理，Vectorize 负责向量检索，Agents SDK 则把有状态 agent 的思路放到 Durable Objects 上。这个组合的价值不在于每个单品都赢过所有竞品，而在于它们能放在同一个边缘平台里协作。

如果你要做 AI 应用，这条路线很值得先看。因为你通常不只是在找“模型”，你还在找入口、记忆、检索和状态怎么连起来。

### 常见误解

别把 Cloudflare 学成产品目录。目录看完了，不代表你会用。真正有用的，是知道先后顺序。

如果你只需要一个静态站，就先学 Pages；如果你要一层请求处理，就补 Workers；如果你要文件，再看 R2；如果你要轻结构化数据，再看 D1；如果你开始处理协同、会话、在线状态，再看 Durable Objects。

### 边界在哪里

也别每个产品都平均用力。Cloudflare 的产品很多，但读者真正需要的不是“全都知道”，而是“知道哪一个先碰，哪一个后碰，哪一个暂时别碰”。

所以这章最重要的建议其实很朴素：先按问题学，不按名词学。先知道自己缺入口、计算、数据、异步还是状态，再去看对应产品，会省很多时间。

> 核心建议：产品地图的作用不是让你背下来，而是让你在真实项目里先选对第一站。
