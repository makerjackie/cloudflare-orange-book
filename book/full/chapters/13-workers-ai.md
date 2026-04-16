---
part: "Part 4: AI 与浏览器能力"
partEn: AI and Browser Capabilities
number: "13"
title: Workers AI，Cloudflare 的推理层
enTitle: Workers AI, Cloudflare's Inference Layer
summary: Workers AI 是 Cloudflare 的推理层，不是控制台。它适合把模型调用贴近业务请求，但不负责检索、治理或流程编排。
sources:
  - label: Cloudflare Workers AI
    url: https://developers.cloudflare.com/workers-ai/
  - label: Cloudflare Workers AI pricing
    url: https://developers.cloudflare.com/workers-ai/platform/pricing/
  - label: Cloudflare Workers
    url: https://developers.cloudflare.com/workers/
  - label: AI Gateway
    url: https://developers.cloudflare.com/ai-gateway/
  - label: Vectorize
    url: https://developers.cloudflare.com/vectorize/
  - label: Agents docs
    url: https://developers.cloudflare.com/agents/
---

很多人第一次想把 AI 接进产品里，脑子里想的不是“我要做一个大模型平台”，而是更具体的事，摘要、分类、抽取、翻译、图片理解、客服辅助。

Workers AI 就是冲着这种需求来的。它不是让你从零养一套模型基础设施，而是让你在 Cloudflare 的网络上直接调用推理能力，把 AI 放到离业务请求更近的地方。

它要解决的不是“我有没有一个 AI 平台”，而是“我能不能在同一条请求链路里，把推理先做掉，再把结果交回业务”。这也是为什么它更像推理层，不像控制层。

| 维度 | Workers AI | 不是它的职责 |
| --- | --- | --- |
| 定位 | 托管推理层，负责模型调用 | 不是模型治理平台，也不是检索系统 |
| 最适合 | 摘要、分类、抽取、理解、轻量生成 | 不适合拿来直接做知识库或工作流总控 |
| 常见组合 | `Workers + Workers AI + Vectorize + AI Gateway` | 不是单独依赖一个模型名就能落地 |
| 最容易误解 | 以为它等于“Cloudflare 的 AI 总入口” | 真正的控制层在 `AI Gateway`，检索层在 `Vectorize` |

### 13.1 它擅长的不是炫技，而是贴身

官方文档把 Workers AI 讲得很直接，serverless GPU、全球网络、从 Workers、Pages 或 API 调用，都在同一条线上。

这件事的好处很实在：

- 你少了一层外部模型接入的复杂度。
- 你的 AI 调用和业务请求更容易放在一起做。
- 你能把推理、存储、路由和权限放到同一个控制面里。

对已经在 Cloudflare 上的项目来说，这种贴身感很值钱。你不需要先把流量搬去别的地方，再把结果搬回来。

### 13.2 什么时候它特别合适

Workers AI 最适合的，是那些模型能力够用、但业务又很在乎链路短的场景。

比如：

- 生成摘要和标签
- 文本分类和抽取
- 图片识别和审核
- 轻量问答
- 和边缘请求强相关的实时 AI 功能

如果你的站点、API、登录页、内容分发本来就跑在 Cloudflare 上，Workers AI 会显得特别顺。你可以直接把它接进 Worker，少很多中间层。

### 13.3 什么时候别硬上

这章也得说实话，Workers AI 不是所有 AI 项目的最优解。

如果你要的是最前沿、最复杂、最强 reasoning 的模型，或者你对某一家模型供应商有非常明确的依赖，直接用对应厂商的 API 可能更稳。  
如果你需要很强的私有模型定制、特别重的微调流程，Cloudflare 也不是你唯一的选择。

它的强项是平台感，不是“所有模型都最强”。这两者差别很大。

### 13.4 它和控制层、检索层怎么分

很多人会把 AI 产品混成一团，其实最简单的拆法是四层。

| 层 | Cloudflare 里的代表 | 负责什么 | 读者该记住什么 |
| --- | --- | --- | --- |
| 推理层 | Workers AI | 生成答案、摘要、分类、抽取 | 它负责“算” |
| 控制层 | AI Gateway | 缓存、限流、日志、重试、回退 | 它负责“管” |
| 检索层 | Vectorize | 找上下文、召回相关片段 | 它负责“找” |
| 应用编排层 | Agents SDK / Workflows | 状态、工具调用、长流程 | 它负责“串” |

Workers AI 只占第一层。它很重要，但它只是第一层。

### 13.5 和谁一起看最顺

Workers AI 最好和这几样一起看：

- Workers，用来接请求和编排业务逻辑。
- Vectorize，用来做检索和上下文召回。
- AI Gateway，用来统一管外部模型流量、缓存、限流和观测。
- Agents SDK，用来做有状态 agent。

如果你把它们拆开理解，就会觉得只是几个产品名；如果你把它们连起来看，才会发现 Cloudflare 想做的是一条从请求入口到推理到记忆的完整链路。

### 13.6 使用边界

别把 Workers AI 理解成“Cloudflare 上的免费 AI”。

它的定位是托管推理，不是无成本推理。模型 catalog 也会变，支持范围会变，具体能力和限制最好都按官方文档和当前产品页来判断。写产品方案的时候，尽量不要把某个具体模型名写死成架构前提。

真正稳的方式，是先决定你需要的是哪类能力，再看 Workers AI 能不能满足；而不是先看到一个模型名字，就把整个产品路线贴上去。

> 核心建议：Workers AI 适合做离业务最近的推理层，不适合被当成 AI 总控台。先想清楚你要的是“算”“管”“找”还是“串”，再决定要不要把它放进链路里。
