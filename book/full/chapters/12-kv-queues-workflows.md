---
part: "Part 3: 开发者平台主线"
partEn: Developer Platform Core
number: "12"
title: KV、Queues、Workflows
enTitle: KV, Queues, and Workflows
summary: KV 负责读多写少的配置与状态，Queues 负责把同步请求和后台处理拆开，Workflows 负责把多步骤、可恢复的长任务做稳。
sources:
  - label: Cloudflare Workers KV
    url: https://developers.cloudflare.com/kv/
  - label: Workers KV concept
    url: https://developers.cloudflare.com/kv/concepts/how-kv-works/
  - label: Cloudflare Queues
    url: https://developers.cloudflare.com/queues/
  - label: Cloudflare Workflows
    url: https://developers.cloudflare.com/workflows/
  - label: Workers storage options
    url: https://developers.cloudflare.com/workers/platform/storage-options/
---

很多人上 Cloudflare，最先学的是 Workers。再往后走，真正会卡住的往往不是计算，而是三件更琐碎的事，配置放哪，后台活怎么拆，长流程怎么不丢。

这时候，KV、Queues 和 Workflows 就会一起冒出来。它们名字都很短，但解决的问题完全不一样。最容易犯的错，是把它们都当成“后端存储”或者“任务系统”，然后开始乱塞。

### 12.1 先把三者分开看

如果只用一句话概括：

- KV 是给读多写少的键值数据用的，像配置、用户偏好、路由表、缓存。
- Queues 是给异步消息用的，把当前请求和后续处理拆开。
- Workflows 是给需要持续很多步骤、还要能重试和暂停的流程用的。

Cloudflare 官方的产品关系其实很清楚。KV 追求的是全球低延迟读取，Queues 强调的是消息的异步处理和可靠投递，Workflows 则是把“流程”变成平台能力，而不是你自己在代码里硬扛重试、暂停和状态恢复。

这三者不应该互相替代。

### 12.2 什么时候先用 KV

KV 最适合的是那种很轻、很常读、很少改的数据。

比如：

- 网站配置开关
- 用户显示偏好
- 区域路由表
- A/B 测试配置
- 一些边缘缓存型数据

它的价值在于快，尤其是读快。对边缘应用来说，这种快很有用，因为很多请求根本不值得绕去别的数据库。你把一个小配置放进 KV，Worker 就能在离用户更近的地方直接拿到。

但别把 KV 想成“万能数据库”。它不是拿来做事务的，也不是拿来承接复杂写入逻辑的。它更像一个分发很广、读取很顺手的配置层。

### 12.3 Queues 适合把请求切开

Queues 解决的是另一个老问题，别让用户请求一直等后台慢活。

很多动作表面上像“接口返回”，背后其实还有一串事情要做，发通知、写日志、同步第三方、生成报表、处理图片、跑风控。你如果都塞在同步请求里，接口就会越来越慢，失败也更难处理。

Queue 的思路很简单，把这件事先收下来，再慢慢做。

这对 Cloudflare 体系特别顺，因为你可以把接入、排队、消费都放在同一个平台里，不用先把消息系统搭得很重。但也正因为它轻，才更要注意消费者的幂等性。消息系统最怕的不是慢，最怕的是你以为它只会跑一次。

### 12.4 Workflows 更像流程引擎

如果 Queue 解决的是“先收下来”，那 Workflows 解决的就是“把后面的步骤做稳”。

Cloudflare 官方把 Workflows 定位成可持久化的多步骤应用，能自动重试、能暂停等待外部事件、还能持续分钟、小时甚至更久。这个定位很适合真正有流程感的任务。

比如：

- 上传文件后要先入库，再生成摘要，再等待人工审核，再发布
- 注册流程里要发邮件、等确认、过期后再触发清理
- AI 任务里要依次拉取上下文、调用模型、检查结果、失败后再补偿

它和 Queues 的关系很像“前后两段”。Queues 负责把事情异步地送出去，Workflows 负责把送出去之后的整条路走完整。

### 12.5 这三者怎么搭最顺

比较顺手的组合通常是这样：

1. Worker 先接请求。
2. 需要快读的配置放 KV。
3. 需要异步处理的事件丢进 Queues。
4. 需要多步骤保证的任务交给 Workflows。

如果你还在补数据层，可以再配上 D1 或 Durable Objects。D1 更像轻量关系库，Durable Objects 更像强一致的状态协调层。它们都不该被 KV 取代。

Cloudflare 路线最适合的，是那些已经在边缘接请求、又想把配置、异步和长流程留在同一个平台上的团队。这样最省心。你不需要在不同云服务之间来回跳。

### 12.6 一个提醒

这章最该记住的一点，是别把“能放进去”误认为“应该放进去”。

KV 不是主库，Queues 不是定时器，Workflows 也不是所有后台任务的默认答案。真正稳的做法，是先看这件事到底是配置、异步消息，还是可恢复流程，再决定用哪一层。顺序错了，后面就会一直补洞。

