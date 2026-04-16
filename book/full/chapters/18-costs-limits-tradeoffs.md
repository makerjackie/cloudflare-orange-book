---
part: "Part 5: 架构、成本与运维"
partEn: Architecture, Cost, and Operations
number: "18"
title: 成本、限额、冷启动焦虑和什么时候会撞墙
enTitle: Costs, Limits, Cold Start Anxiety, and When You Hit the Wall
summary: Cloudflare 的真正成本不只是账单数字，更是请求链路、限制边界和你愿不愿意为平台特性改写架构。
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

讲 Cloudflare 的成本，最容易掉进一个坑：只盯着单价。实际用起来你会发现，真正贵的往往不是某一次请求本身，而是你把链路拆得太碎之后，整条链路开始反复交钱、交时间、交复杂度。

### 18.1 成本不只是账单，是架构选择

Cloudflare 很适合小团队的一个原因，是它能把不少基础设施成本前移成平台成本。你不用自己养机器、补证书、维护入口层，很多时候也不用先买一堆固定容量。

但这不代表“便宜”就会自动发生。比较现实的说法是：Cloudflare 把一部分成本从运维变成了使用量和设计约束。你做得越接近平台习惯，越省；你越想把它当传统后端拼装，越容易在使用体验上感觉别扭。

### 18.2 真正要盯的是哪几类花费

很多项目的成本不是从某一个产品暴涨，而是从几个小地方慢慢叠起来的。

- 请求链路变长了，子请求和外部依赖开始增多。
- 对象、日志、图片、导出包被频繁读写。
- 你为了简单，把一个本来应该异步的步骤留在了同步路径里。
- 团队开始大量依赖预览环境、调试日志和额外观测能力。

所以，成本评估最好不要只看“这个产品贵不贵”，而要看“这个架构会不会把一条请求拆成五六段，并在每一段都留下摩擦”。

### 18.3 限额不是坏事，常常是提醒你改模型

Cloudflare 的很多能力都带有明确限制。这里不建议把某个具体数字背下来，因为这些值会变；更重要的是知道限制大致分哪几类：

- 执行时间和 CPU 时间。
- 请求次数、子请求次数和调用链复杂度。
- 存储和对象生命周期。
- 队列吞吐、并发和重试。
- 日志保留、观测采样和导出频率。

这些限制不一定是问题，很多时候它们只是告诉你：这不是一个适合重型长事务或超长后台批处理的平台。你如果把模型换对了，限制反而会逼你写出更干净的系统。

### 18.4 冷启动焦虑，很多时候是错位焦虑

大家说“冷启动”时，往往把几个完全不同的问题混在一起了。

有一种冷启动，是真正的运行时启动。Cloudflare 这种边缘平台在这方面通常比传统容器平台轻得多，因为它不是让你管理一大堆固定实例。

但更常见的冷启动，其实是依赖冷启动：数据库连接慢、外部 API 慢、对象存储读写慢、一次请求里又查库又打第三方又写日志。你以为自己怕的是 runtime，其实怕的是链路。

所以不要只盯“有没有冷启动”，还要看：

- 你的首屏是不是要跨太多服务。
- 你的接口是不是把同步路径做得太长。
- 你的状态是不是可以先缓存或收口。

### 18.5 什么时候该承认平台不合适

Cloudflare 不是不能做大系统，而是有些系统天生不该硬塞进边缘模型。

如果你需要很复杂的长事务、强一致多写、重型批处理、深度内网拓扑，或者你的业务本身就依赖一整套传统云上的运行假设，那继续往 Cloudflare 上硬拽，通常会让工程复杂度上升，而不是下降。

最实用的判断不是“它能不能做”，而是“它是不是这件事最顺手的那层”。能让你少操心的地方，就留给 Cloudflare；需要重后端治理的地方，就别强行边缘化。

