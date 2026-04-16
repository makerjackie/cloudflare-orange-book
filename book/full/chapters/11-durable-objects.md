---
part: "Part 3: 开发者平台主线"
partEn: "Developer Platform Core"
number: "11"
title: "Durable Objects，什么时候该把状态收拢起来"
enTitle: "Durable Objects, When to Gather State"
summary: "解释 Durable Objects 为什么不是数据库也不是缓存，而是一种把共享状态和协调逻辑收拢到一起的原语。"
sources:
  - label: Cloudflare Durable Objects
    url: https://developers.cloudflare.com/durable-objects/
  - label: Rules of Durable Objects
    url: https://developers.cloudflare.com/durable-objects/best-practices/rules-of-durable-objects/
  - label: Cloudflare Workers
    url: https://developers.cloudflare.com/workers/
  - label: Cloudflare D1
    url: https://developers.cloudflare.com/d1/
---

如果说 Workers 是 Cloudflare 的主运行时，那 Durable Objects 就是这条主线里最容易让人卡住、但也最能拉开差距的能力。它不是数据库，也不是缓存，更不是给架构图贴标签的高级名词。

它真正解决的问题只有一个：当很多请求必须围着同一份状态转，而且还不能乱序、不能打架、不能互相覆盖时，你需要一个明确的协调点。聊天房间、多人协作、实时通知、游戏房间、分布式锁、计数器、会话协调，这些东西都不是“读写表”那么简单。

### 主表

| 维度 | 说明 |
| --- | --- |
| 定位 | Cloudflare 的状态协调原语。 |
| 最适合 | 房间状态、会话协调、计数器、锁、实时协作、顺序敏感逻辑。 |
| 不适合 | 复杂查询、大规模关系数据、长期批量存储。 |
| 常见组合 | Workers + Durable Objects、DO + D1、DO + R2。 |
| 最容易误解 | 把它当成“更高级的数据库”，或者把它当成“更快的缓存”。 |

### 它为什么存在

传统无状态函数最舒服的地方，在于每个请求都可以独立处理。但现实里的很多产品偏偏不是这样。总有人要在同一个房间里看见同一份在线状态，总有人要知道这一步是不是已经发生过，总有人要保证多个动作按一个顺序落地。

Durable Objects 的价值就在这里。它把这类问题从分布式系统里最难的部分收回来，让你围绕一个有身份的对象编程。很多本来要靠外部锁、轮询和补偿逻辑才能凑出来的东西，终于能自然地写出来。

### 什么时候该用，什么时候别用

| 该用 | 别用 |
| --- | --- |
| 你的问题是“同一份状态不能乱”。 | 你的问题只是普通的 CRUD 或查询。 |
| 你需要把某个 key 的请求严格串行化。 | 你想把所有业务数据都塞进一个协调对象里。 |
| 你要做聊天室、协作编辑、实时房间、计数器、锁。 | 你把它当成更高级的数据库，期待它替你做复杂分析。 |

### 它和相邻产品的关系

| 产品 | 关系 |
| --- | --- |
| Workers | 入口和请求编排层。 |
| D1 | 结构化业务数据层，适合保存沉淀后的结果。 |
| R2 | 文件和大对象层。 |
| KV | 读多写少的键值层，不负责强协调。 |
| Queues | 异步消息层，不负责共享状态收口。 |

### 常见误解

- 误解一：Durable Objects 是数据库。不是，它是协调状态的原语。
- 误解二：只要用了 DO，系统就一定更快。不是，它的价值在一致性和顺序，不在所有场景的性能。
- 误解三：DO 适合替代一切后端状态。不是，文件、关系数据、异步消息都应该留给更合适的产品。

### 边界在哪里

- DO 负责收口共享状态，不负责大规模查询。
- DO 负责在线协调，不负责长期批量仓储。
- DO 的门槛高，不是因为概念难，而是因为它逼你重新想状态应该放哪。

> 核心建议：只要你的问题开始出现“并发就会乱”，就该认真看 Durable Objects。它贵，但贵得有理由。
