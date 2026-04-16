---
part: "Part 5: 架构、成本与运维"
partEn: Architecture, Cost, and Operations
number: "18"
title: 成本、免费层与平台边界
enTitle: Costs, Free Tiers, and Platform Boundaries
summary: 真正的成本不只是账单数字，还包括你是否愿意为了平台边界重写链路、拆分状态和收口职责。
sources:
  - label: Cloudflare Workers Limits
    url: https://developers.cloudflare.com/workers/platform/limits/
  - label: Cloudflare Workers Pricing
    url: https://developers.cloudflare.com/workers/platform/pricing/
  - label: Pages Functions Pricing
    url: https://developers.cloudflare.com/pages/functions/pricing/
  - label: Cloudflare D1 Pricing
    url: https://developers.cloudflare.com/d1/platform/pricing/
  - label: Cloudflare R2 Pricing
    url: https://developers.cloudflare.com/r2/pricing/
  - label: Cloudflare Durable Objects Pricing
    url: https://developers.cloudflare.com/durable-objects/platform/pricing/
  - label: Cloudflare KV Pricing
    url: https://developers.cloudflare.com/kv/platform/pricing/
  - label: Cloudflare Queues Pricing
    url: https://developers.cloudflare.com/queues/platform/pricing/
  - label: Cloudflare Workflows Pricing
    url: https://developers.cloudflare.com/workflows/reference/pricing/
  - label: Cloudflare Workers AI Pricing
    url: https://developers.cloudflare.com/workers-ai/platform/pricing/
  - label: Cloudflare Vectorize Pricing
    url: https://developers.cloudflare.com/vectorize/platform/pricing/
  - label: Cloudflare Browser Run Pricing
    url: https://developers.cloudflare.com/browser-run/pricing/
  - label: Cloudflare Turnstile Plans
    url: https://developers.cloudflare.com/turnstile/plans/
  - label: Cloudflare Durable Objects Limits
    url: https://developers.cloudflare.com/durable-objects/platform/limits/
  - label: Cloudflare Queues Limits
    url: https://developers.cloudflare.com/queues/platform/limits/
---

看 Cloudflare 成本，先别只盯单价。真正会拉高成本的，通常是请求链路、状态模型、外部依赖和运维治理一起叠上来。

### 18.1 先看主表

| 成本来源 | 你真正付出的东西 | 最常见的触发方式 | 优先怎么改 |
| --- | --- | --- | --- |
| 请求链路 | 多一次跳转，多一次外部依赖。 | 一个请求里查太多服务。 | 先收短同步路径。 |
| 存储层 | 读写次数和对象形态。 | 图片、日志、导出包、热数据混在一起。 | 把对象和结构化数据拆开。 |
| 状态协调 | 并发冲突和回写复杂度。 | 多个无状态函数同时改同一份状态。 | 交给 Durable Objects。 |
| 异步系统 | 消息、重试、批处理和等待。 | 把慢任务留在主请求里。 | 用 Queues 或 Workflows。 |
| 团队协作 | 观测、权限、发布和回滚。 | 多人共用一个发布入口。 | 先把治理规则定下来。 |

### 18.2 免费入口与付费方式

下面这两张表对应 2026 年 4 月 17 日查阅的 Cloudflare 官方定价页口径。数字和计划会调整，但“先用什么免费层起步、后续按什么维度收费”这两件事最值得先记住。

| 产品 | 免费层 | 付费触发 | 计费单位 | 常见限制 |
| --- | --- | --- | --- | --- |
| Workers | `Workers Free` | 需要更高配额或正式预算时进 `Workers Paid` | requests, CPU time | Paid 最低 `US$5/月` |
| Pages | 静态资源请求免费且不限量；Functions 走 Workers 免费层 | 只要用 Pages Functions，就并入 Workers 计费 | Workers requests / CPU time | 静态资源本身不收费 |
| R2 | `10 GB-month` + `1M Class A` + `10M Class B` | 超出免费存储或操作量 | GB-month, Class A/B ops, IA retrieval | direct egress free |
| D1 | `5M rows read/day` + `100k rows written/day` + `5 GB` | 超出读写或存储额度 | rows read, rows written, storage | 轻量 SQL，非重型主库 |
| Durable Objects | `100k requests/day` + `13,000 GB-s/day` | 超出请求或时长；SQLite storage 进入计费 | requests, duration, SQLite storage | Free 仅 SQLite-backed |
| KV | `100k reads/day` + `1k writes/day` + `1 GB` | 超出操作或存储额度 | key ops, storage | 读多写少更合适 |

| 产品 | 免费层 | 付费触发 | 计费单位 | 常见限制 |
| --- | --- | --- | --- | --- |
| Queues | `10,000 operations/day` | 超出每日操作量 | operations | 每 `64 KB` 算一次，retention 固定 `24 hours` |
| Workflows | Free Workers 内含；`100k requests/day` 共享 + `10 ms CPU` + `1 GB` | 超出 invocations、CPU 或 storage 包含量 | invocations, CPU time, storage | 长流程原语，不是消息队列 |
| Workers AI | `10,000 Neurons/day` | 超出每日 Neurons | Neurons | 先看模型与区域可用性 |
| Vectorize | Workers Free 可试用 | 有稳定查询或存储体量 | queried dimensions, stored dimensions | 不按索引个数收费 |
| Browser Run | `10 minutes/day` + `3 concurrent browsers` | 超出免费时长或并发 | browser hours, concurrency | 真浏览器资源，先看权限 |
| Turnstile | Free plan；`up to 20 widgets` | Enterprise 需求或更高上限 | plan / sales | 可独立接入 |

### 18.3 读这两张表时先拿到四个判断

| 判断 | 为什么重要 |
| --- | --- |
| Workers 是总入口 | Pages Functions、KV、Workflows、Durable Objects 很多时候都和 Workers 账户与运行时一起理解 |
| R2 的关键点是 egress free | 这会直接改变文件分发、下载链路和对象存储选型 |
| D1 / KV / Queues / Durable Objects 都有清晰免费层 | 早期产品可以先把闭环跑起来，再按读写、消息和状态规模继续扩 |
| Workers AI / Vectorize / Browser Run 都有明确 POC 入口 | AI 和自动化链路可以先试，再决定是否进入正式预算 |

### 18.4 架构对账单的影响

Cloudflare 很适合小团队的一点，是它能把不少基础设施成本前移成平台成本。你不用自己养机器、补证书、维护入口层，很多时候也不用先买一堆固定容量。

但这不代表“便宜”会自动发生。更准确的说法是：Cloudflare 把一部分成本从运维变成了使用量和设计约束。你越接近平台习惯，越省；你越想把它当传统后端拼装，越容易在体验上感觉别扭。

### 18.5 常见成本症状与处理顺序

| 现象 | 常见真因 | 先别急着做什么 | 更应该先做什么 |
| --- | --- | --- | --- |
| 账单高 | 请求链路过长。 | 先调单价。 | 先看是不是同步步骤太多。 |
| 延迟高 | 外部依赖太多。 | 先换更贵的产品。 | 先收口依赖和缓存。 |
| 开发慢 | 过早拆得太细。 | 先追求全量平台化。 | 先把关键路径跑通。 |
| 故障难查 | 日志和请求对不上。 | 先堆更多图表。 | 先统一 request id 和日志规范。 |
| 发布怕出事 | 权限和流程不清楚。 | 先放大管理员权限。 | 先拆权限和发布面。 |

### 18.6 常见限额类型

Cloudflare 的很多能力都带着明确限制。这里不建议死背具体数字，因为这些值会变；更重要的是知道限制大致分哪几类。

- 执行时间和 CPU 时间。
- 请求次数、子请求次数和调用链复杂度。
- 存储和对象生命周期。
- 队列吞吐、并发和重试。
- 日志保留、观测采样和导出频率。

这些限制不一定是问题。很多时候它们只是在提醒你：这不是一个适合重型长事务或超长后台批处理的平台。模型换对了，限制反而会逼你写出更干净的系统。

### 18.7 冷启动常见来源

大家说“冷启动”时，往往把几个完全不同的问题混在一起了。

有一种冷启动，是真正的运行时启动。Cloudflare 这种边缘平台在这方面通常比传统容器平台轻，因为它不需要你管理一大堆固定实例。

但更常见的冷启动，其实是依赖冷启动：数据库连接慢、外部 API 慢、对象存储读写慢、一次请求里又查库又打第三方又写日志。你以为自己怕的是 runtime，其实怕的是链路。

### 18.8 不适合放进 Cloudflare 的系统

Cloudflare 不是不能做大系统，而是有些系统天生不该硬塞进边缘模型。

如果你需要很复杂的长事务、强一致多写、重型批处理、深度内网拓扑，或者你的业务本身就依赖一整套传统云上的运行假设，那继续往 Cloudflare 上硬拽，通常会让工程复杂度上升，而不是下降。

> 核心建议：先改模型，再看成本。不要先把问题理解成“单价贵不贵”，而是先问“这个链路是不是本来就写错了”。
