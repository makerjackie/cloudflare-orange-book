---
part: "Part 5: 架构、成本与运维"
partEn: Architecture, Cost, and Operations
number: "18"
title: 成本、限额和什么时候别硬上
enTitle: Costs, Limits, and When Not to Force It
summary: 真正的成本不只是账单数字，而是你愿不愿意为了平台边界改架构、拆链路、收口状态。
sources:
  - label: Cloudflare Workers Limits
    url: https://developers.cloudflare.com/workers/platform/limits/
  - label: Cloudflare Workers Pricing
    url: https://developers.cloudflare.com/workers/platform/pricing/
  - label: Cloudflare D1 Pricing
    url: https://developers.cloudflare.com/d1/platform/pricing/
  - label: Cloudflare R2 Pricing
    url: https://developers.cloudflare.com/r2/pricing/
  - label: Cloudflare Durable Objects Limits
    url: https://developers.cloudflare.com/durable-objects/platform/limits/
  - label: Cloudflare Queues Limits
    url: https://developers.cloudflare.com/queues/platform/limits/
---

讲 Cloudflare 的成本，最容易掉进一个坑：只盯单价。实际用起来你会发现，真正贵的往往不是某一次请求，而是你把链路拆得太碎以后，整条链路开始反复交时间、交复杂度、交调试成本。

### 18.1 先看主表

| 成本来源 | 你真正付出的东西 | 最常见的触发方式 | 优先怎么改 |
| --- | --- | --- | --- |
| 请求链路 | 多一次跳转，多一次外部依赖。 | 一个请求里查太多服务。 | 先收短同步路径。 |
| 存储层 | 读写次数和对象形态。 | 图片、日志、导出包、热数据混在一起。 | 把对象和结构化数据拆开。 |
| 状态协调 | 并发冲突和回写复杂度。 | 多个无状态函数同时改同一份状态。 | 交给 Durable Objects。 |
| 异步系统 | 消息、重试、批处理和等待。 | 把慢任务留在主请求里。 | 用 Queues 或 Workflows。 |
| 团队协作 | 观测、权限、发布和回滚。 | 多人共用一个发布入口。 | 先把治理规则定下来。 |

### 18.2 成本不只是账单，是架构选择

Cloudflare 很适合小团队的一点，是它能把不少基础设施成本前移成平台成本。你不用自己养机器、补证书、维护入口层，很多时候也不用先买一堆固定容量。

但这不代表“便宜”会自动发生。更准确的说法是：Cloudflare 把一部分成本从运维变成了使用量和设计约束。你越接近平台习惯，越省；你越想把它当传统后端拼装，越容易在体验上感觉别扭。

### 18.3 先判断是哪一种“贵”

| 现象 | 常见真因 | 先别急着做什么 | 更应该先做什么 |
| --- | --- | --- | --- |
| 账单高 | 请求链路过长。 | 先调单价。 | 先看是不是同步步骤太多。 |
| 延迟高 | 外部依赖太多。 | 先换更贵的产品。 | 先收口依赖和缓存。 |
| 开发慢 | 过早拆得太细。 | 先追求全量平台化。 | 先把关键路径跑通。 |
| 故障难查 | 日志和请求对不上。 | 先堆更多图表。 | 先统一 request id 和日志规范。 |
| 发布怕出事 | 权限和流程不清楚。 | 先放大管理员权限。 | 先拆权限和发布面。 |

### 18.4 限额不是坏事，常常是提醒你改模型

Cloudflare 的很多能力都带着明确限制。这里不建议死背具体数字，因为这些值会变；更重要的是知道限制大致分哪几类。

- 执行时间和 CPU 时间。
- 请求次数、子请求次数和调用链复杂度。
- 存储和对象生命周期。
- 队列吞吐、并发和重试。
- 日志保留、观测采样和导出频率。

这些限制不一定是问题。很多时候它们只是告诉你：这不是一个适合重型长事务或超长后台批处理的平台。你如果把模型换对了，限制反而会逼你写出更干净的系统。

### 18.5 冷启动焦虑，很多时候是错位焦虑

大家说“冷启动”时，往往把几个完全不同的问题混在一起了。

有一种冷启动，是真正的运行时启动。Cloudflare 这种边缘平台在这方面通常比传统容器平台轻，因为它不需要你管理一大堆固定实例。

但更常见的冷启动，其实是依赖冷启动：数据库连接慢、外部 API 慢、对象存储读写慢、一次请求里又查库又打第三方又写日志。你以为自己怕的是 runtime，其实怕的是链路。

### 18.6 什么时候该承认平台不合适

Cloudflare 不是不能做大系统，而是有些系统天生不该硬塞进边缘模型。

如果你需要很复杂的长事务、强一致多写、重型批处理、深度内网拓扑，或者你的业务本身就依赖一整套传统云上的运行假设，那继续往 Cloudflare 上硬拽，通常会让工程复杂度上升，而不是下降。

> 核心建议：先改模型，再看成本。不要先把问题理解成“单价贵不贵”，而是先问“这个链路是不是本来就写错了”。
