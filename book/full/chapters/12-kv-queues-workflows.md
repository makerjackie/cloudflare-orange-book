---
part: "Part 3: 开发者平台主线"
partEn: "Developer Platform Core"
number: "12"
title: "KV、Queues、Workflows，三种完全不同的后端活"
enTitle: "KV, Queues, and Workflows, Three Very Different Backend Jobs"
summary: "把 KV、Queues 和 Workflows 分开讲清楚：一个管读多写少的数据，一个管异步消息，一个管可恢复的长流程。"
sources:
  - label: Workers KV
    url: https://developers.cloudflare.com/kv/
  - label: How KV works
    url: https://developers.cloudflare.com/kv/concepts/how-kv-works/
  - label: Cloudflare Queues
    url: https://developers.cloudflare.com/queues/
  - label: Cloudflare Workflows
    url: https://developers.cloudflare.com/workflows/
  - label: Storage options
    url: https://developers.cloudflare.com/workers/platform/storage-options/
---

很多人上 Cloudflare，最先学的是 Workers。再往后走，真正会卡住的往往不是计算，而是三件更琐碎的事：配置放哪，后台活怎么拆，长流程怎么不丢。

这时候，KV、Queues 和 Workflows 就会一起冒出来。它们名字都很短，但解决的问题完全不一样。最容易犯的错，是把它们都当成“后端存储”或者“任务系统”，然后开始乱塞。

### 主表

| 维度 | KV | Queues | Workflows |
| --- | --- | --- | --- |
| 定位 | 读多写少的键值层。 | 异步消息层。 | 可恢复的多步骤流程层。 |
| 最适合 | 配置、偏好、路由表、缓存型数据。 | 通知、日志、批处理、第三方同步、后台任务。 | 审批流、数据管道、AI 多步任务、需要暂停恢复的长流程。 |
| 不适合 | 事务、热写同一 key、复杂业务状态。 | 共享状态协调、复杂流程编排。 | 简单 fire-and-forget 任务。 |
| 常见组合 | Workers + KV。 | Workers + Queues。 | Workers + Workflows。 |
| 最容易误解 | 把 KV 当主库。 | 把 Queues 当数据库或定时器。 | 把 Workflows 当成“更慢的 Queue”。 |

### 先把三者分开看

这三者不应该互相替代。

- KV 负责“读什么快、写什么少”。
- Queues 负责“先收下来，再慢慢做”。
- Workflows 负责“后面的步骤要做稳，还要能继续跑”。

Cloudflare 官方把它们放在一起，不是因为它们相似，而是因为它们刚好覆盖了后端里最容易被混掉的三类活。

### KV 什么时候该用，什么时候别用

| 该用 | 别用 |
| --- | --- |
| 你要放的是网站配置、用户偏好、路由表、A/B 配置。 | 你要做事务、强一致写入或复杂更新。 |
| 你的访问模式是读多写少。 | 你的热点 key 会被频繁改写。 |
| 你想让 Worker 在边缘附近直接拿到一个轻量值。 | 你想把它当主数据库。 |

### Queues 什么时候该用，什么时候别用

| 该用 | 别用 |
| --- | --- |
| 你不想让用户请求一直等后台慢活。 | 你想用它来保存共享状态。 |
| 你要做通知、日志、批量同步、图片处理、风控后处理。 | 你想拿它做完整流程控制。 |
| 你接受消息消费要考虑幂等性。 | 你希望它天然等于“只跑一次”。 |

### Workflows 什么时候该用，什么时候别用

| 该用 | 别用 |
| --- | --- |
| 你要处理能暂停、能重试、能等待外部事件的长流程。 | 你只是想把一个简单任务异步抛出去。 |
| 你要把多步动作做成平台级流程，而不是手写一堆补偿逻辑。 | 你其实并不需要流程，只需要一个消息队列。 |
| 你的任务会跨分钟、小时甚至更久。 | 你的任务本身很短，而且没有状态恢复需求。 |

### 三者怎么选

| 你真正想解决的问题 | 先看谁 |
| --- | --- |
| 读一个轻量配置 | KV |
| 把请求和后台工作拆开 | Queues |
| 把一个长任务做稳，失败后还能继续 | Workflows |
| 还要有结构化数据 | D1 |
| 还要有强一致状态 | Durable Objects |

### 常见误解

- 误解一：KV、Queues、Workflows 都是“后端存储”。不是，它们分别是键值层、消息层和流程层。
- 误解二：Workflows 只是更强的 Queues。不是，Queues 负责投递，Workflows 负责流程状态。
- 误解三：KV 适合所有状态。不是，读多写少才是它的主场。

### 边界在哪里

- KV 不负责强一致。
- Queues 不负责共享状态协调。
- Workflows 不负责简单消息投递。

> 核心建议：先分清你要的是键值、消息，还是流程。顺序一错，后面就会一直补洞。
