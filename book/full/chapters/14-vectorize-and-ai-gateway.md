---
part: "Part 4: AI 与浏览器能力"
partEn: AI and Browser Capabilities
number: "14"
title: Vectorize 和 AI Gateway，检索层与控制层
enTitle: Vectorize and AI Gateway, Retrieval and Control Layers
summary: Vectorize 负责语义检索，AI Gateway 负责模型控制。一个管“找得到”，一个管“用得稳”。
sources:
  - label: Cloudflare Vectorize
    url: https://developers.cloudflare.com/vectorize/
  - label: Vectorize limits
    url: https://developers.cloudflare.com/vectorize/platform/limits/
  - label: Cloudflare AI Gateway
    url: https://developers.cloudflare.com/ai-gateway/
  - label: Cloudflare AI Gateway features
    url: https://developers.cloudflare.com/ai-gateway/features/
  - label: Cloudflare AI Gateway guardrails
    url: https://developers.cloudflare.com/ai-gateway/features/guardrails/
  - label: Cloudflare AI Gateway DLP
    url: https://developers.cloudflare.com/ai-gateway/features/dlp/
  - label: Cloudflare Workers AI
    url: https://developers.cloudflare.com/workers-ai/
---

这两个产品放在一起看最省事，因为它们正好卡在 AI 应用最常见的两道坎上。

第一道坎是，模型不知道你的业务资料。第二道坎是，模型调用一多，成本、延迟、稳定性和安全性就开始乱。

Vectorize 解决前半段，AI Gateway 解决后半段。

| 维度 | Vectorize | AI Gateway |
| --- | --- | --- |
| 角色 | 检索层，存和找向量 | 控制层，管模型流量 |
| 最适合 | 语义搜索、RAG、推荐、分类、召回 | 缓存、限流、日志、重试、fallback、DLP |
| 不适合 | 直接当原文仓库或业务数据库 | 直接替代模型供应商 |
| 常见组合 | `R2 / D1 + Vectorize + Workers AI` | `Workers + AI Gateway + 外部模型` |
| 最容易误解 | 以为它是知识库本体 | 以为它是模型本身 |

### 14.1 Vectorize 不是知识库，它是检索层

官方对 Vectorize 的描述很直白，向量数据库，适合语义搜索、推荐、分类、异常检测这类能力。它的核心不是“把文本存进去”，而是“把 embedding 存进去，再按相似度把相关内容捞出来”。

这意味着它更像上下文找回器，而不是原始资料仓库。

很多人会误会这一点，结果把整个文档硬塞成向量，然后指望它自己变聪明。其实不是。真正稳的做法是：

- 原文放在 R2、D1 或其他原始存储里。
- 向量放在 Vectorize 里。
- 查询时先捞相关片段，再交给模型总结或回答。

这样你的系统才知道“内容在哪”，而不只是“像不像”。

### 14.2 AI Gateway 管的是模型调用

AI Gateway 的角色更像一个代理层，放在你的应用和模型供应商之间。

它能做的事很实用：

- 缓存重复请求，减少重复调用
- 限流，控制成本和滥用
- 重试和 fallback，提升稳定性
- 观测，看看请求到底怎么走
- Guardrails 和 DLP，给 AI 流量加安全检查

如果你同时接 OpenAI、Anthropic、DeepSeek 或别的供应商，AI Gateway 的价值会更明显。它把本来分散在各个 SDK 里的控制逻辑，收拢到一个地方。

### 14.3 它们为什么不在同一层

最容易犯的错，是把 Vectorize 和 AI Gateway 都叫成“AI 基础设施”，然后就开始混用。

其实它们面对的是两类完全不同的问题：

| 问题 | 该看谁 | 原因 |
| --- | --- | --- |
| 模型不知道业务上下文 | Vectorize | 你缺的是召回，不是网关 |
| 模型调用太散、太贵、太难审计 | AI Gateway | 你缺的是控制，不是检索 |
| 回答需要真实业务资料支撑 | Vectorize + 原始存储 | 先找到上下文，再去问模型 |
| 需要统一多家模型入口 | AI Gateway | 先管入口，再谈模型能力 |

这就是橙皮书里最该讲透的地方：一个负责“找”，一个负责“管”。

### 14.4 这两个怎么配最自然

一个常见的 AI 应用链路可以这样搭：

1. 原始资料进 R2 或 D1。
2. 资料切片后生成 embeddings。
3. embeddings 存进 Vectorize。
4. 用户提问时先从 Vectorize 找上下文。
5. Worker 把上下文和问题发给模型。
6. 模型调用走 AI Gateway，统一做缓存、限流和审计。

这样拆完，你就不会把所有问题都压在模型本身上。

### 14.5 什么时候 Cloudflare 这条路最划算

如果你的应用本来就在 Cloudflare 上，或者你想把 AI 调用也收进同一个边缘平台，这条路很顺。

尤其在这几类场景里更明显：

- 有 RAG 需求
- 有多模型或多供应商接入
- 有缓存和成本控制诉求
- 有合规、审计、DLP 之类需求
- 有全球用户，想少一点跨地域抖动

这时 Vectorize 和 AI Gateway 放在一起，会比单独拼一个外部检索服务加一层自建代理省心很多。

### 14.6 一个提醒

别把向量检索当成真理，也别把 Gateway 当成魔法。

Vectorize 只能帮你找近似相关内容，不会替你判断答案对不对。AI Gateway 能帮你控流和控险，但它不能替你保证模型回答永远正确。  
如果你的数据需要强过滤、强结构化查询，还是得回到 D1、R2 或别的业务存储。  
如果你的模型调用本来就很简单，只有一个供应商、没有审计需求、也不在乎控制面，多加一层 Gateway 也未必值。

这两个产品都很有用，但都不是默认必选项。它们适合的是已经开始认真经营 AI 业务的人，不是刚试水的 demo。

> 核心建议：Vectorize 负责把相关内容找出来，AI Gateway 负责把模型调用管起来。先把“找”和“管”分开，系统就不会乱。
