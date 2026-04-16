---
part: "Part 4: AI 与浏览器能力"
partEn: AI and Browser Capabilities
number: "13"
title: Workers AI
enTitle: Workers AI
summary: Workers AI 适合把推理放到离业务最近的地方，尤其适合已经在 Cloudflare 上跑应用、又想省掉外部模型接入复杂度的场景。
sources:
  - label: Cloudflare Workers AI
    url: https://developers.cloudflare.com/workers-ai/
  - label: Cloudflare Workers
    url: https://developers.cloudflare.com/workers/
  - label: AI Gateway
    url: https://developers.cloudflare.com/ai-gateway/
  - label: Vectorize
    url: https://developers.cloudflare.com/vectorize/
  - label: Agents docs
    url: https://developers.cloudflare.com/agents/
---

很多人第一次想把 AI 接进产品里，脑子里想的不是“我要做一个大模型平台”，而是更具体的事，摘要、分类、抽取、翻译、图片识别、客服辅助。

Workers AI 就是冲着这种需求来的。它不是让你从零养一套模型基础设施，而是让你在 Cloudflare 的全球网络上直接调用推理能力，把 AI 放到离业务请求更近的地方。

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

### 13.4 和谁一起看最顺

Workers AI 最好和这几样一起看：

- Workers，用来接请求和编排业务逻辑。
- Vectorize，用来做检索和上下文召回。
- AI Gateway，用来统一管外部模型流量、缓存、限流和观测。
- Agents SDK，用来做有状态 agent。

如果你把它们拆开理解，就会觉得只是几个产品名；如果你把它们连起来看，才会发现 Cloudflare 想做的是一条从请求入口到推理到记忆的完整链路。

### 13.5 一个提醒

别把 Workers AI 理解成“Cloudflare 上的免费 AI”。

它的定位是托管推理，不是无成本推理。模型 catalog 也会变，支持范围会变，具体能力和限制最好都按官方文档和当前产品页来判断。写产品方案的时候，尽量不要把某个具体模型名写死成架构前提。

真正稳的方式，是先决定你需要的是哪类能力，再看 Workers AI 能不能满足；而不是先看到一个模型名字，就把整个产品路线贴上去。

