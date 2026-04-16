---
part: "Part 4: AI 与浏览器能力"
partEn: AI and Browser Capabilities
number: "15"
title: Agents SDK，把 Agent 状态和工具接起来
enTitle: Agents SDK, Where Agent State and Tools Meet
summary: Agents SDK 是有状态 agent 的应用编排层，不是模型层。它适合记忆、工具调用、实时连接和长流程协作。
sources:
  - label: Cloudflare Agents docs
    url: https://developers.cloudflare.com/agents/
  - label: Agents API reference
    url: https://developers.cloudflare.com/agents/api-reference/
  - label: Agents concepts
    url: https://developers.cloudflare.com/agents/concepts/what-are-agents/
  - label: Cloudflare Durable Objects
    url: https://developers.cloudflare.com/durable-objects/
  - label: Cloudflare Workflows
    url: https://developers.cloudflare.com/workflows/
  - label: Cloudflare Skills repository
    url: https://github.com/cloudflare/skills
---

Agents SDK 是 Cloudflare 在 AI 这条线里最容易让人产生误解的产品之一。

很多人一看到 agent，就会先想到聊天机器人。但 Cloudflare 讲的不是一个聊天框，而是一个能记住状态、能调用工具、能维持连接、还能和其他流程协作的应用单元。

它不是模型层，也不是简单的 UI 层。更准确地说，它是把 agent 真正跑起来的编排层。

| 维度 | Agents SDK | 它不是 |
| --- | --- | --- |
| 定位 | 有状态 agent 的应用编排层 | 不是模型本身，也不是纯聊天壳 |
| 最适合 | 长会话、工具调用、人工介入、实时状态 | 不适合只做一次性文本生成 |
| 常见组合 | `Workers + Durable Objects + Agents SDK + AI Gateway + Vectorize` | 不需要把所有任务都塞进 agent |
| 最容易误解 | 把 agent 当成“更高级的 prompt” | 真正的难点在状态、连接和边界 |

### 15.1 它为什么适合放在 Cloudflare

官方文档说得很清楚，Agents 运行在 Durable Objects 上。这个细节很重要。

Durable Objects 给了 agent 三样东西：

- 状态
- WebSocket 连接
- 调度和一致性

这意味着 agent 不再只是“一次请求一段输出”，而是可以变成一个持续存在的对象。对要做实时对话、任务编排、多人协作、人工介入的应用来说，这个模型非常顺手。

### 15.2 什么时候应该选它

如果你的产品已经超过了“问一句，答一句”的阶段，Agents SDK 就开始有吸引力了。

比如：

- 有长期记忆的客服或助手
- 需要工具调用的业务 agent
- 需要用户实时看到状态变化的交互
- 需要人工审批再继续执行的流程
- 需要把多个 agent 或多个步骤串起来的系统

这类系统最怕的不是“有没有模型”，而是“状态怎么保持”。Agents SDK 正好就是冲着这个痛点来的。

### 15.3 什么时候别急着上

如果你只是想做一个简单的聊天接口，或者一个批处理脚本，Agents SDK 可能有点重。

Cloudflare 的 agent 路线，强在状态化和实时性，不是强在“任何 AI 场景都要套一层 agent”。

你要是本来就只有单轮调用，没有工具，没有会话状态，也没有异步协作，直接用 Worker 或 Workflow 反而更清爽。不要为了显得现代，就把简单问题做复杂。

### 15.4 它和别的产品怎么分工

先把层次分清，整个链路会顺很多。

| 层 | 产品 | 负责什么 |
| --- | --- | --- |
| 模型层 | Workers AI / 外部模型 | 生成内容 |
| 检索层 | Vectorize | 找上下文 |
| 控制层 | AI Gateway | 管流量、成本和安全 |
| 状态编排层 | Agents SDK | 维持记忆、连接和工具调用 |
| 长流程层 | Workflows | 负责等待、重试和跨步骤推进 |

比较自然的搭配方式是：

- Workers 负责入口和业务路由。
- Workers AI 负责默认模型推理。
- AI Gateway 负责模型流量控制、缓存和安全。
- Vectorize 负责上下文检索。
- Workflows 负责长任务和后台步骤。
- Agents SDK 负责前台交互和状态。

换个说法，Agent 管的是“我和用户怎么持续对话、怎么调用工具”，Workflow 管的是“这件事怎么稳稳做完”。

### 15.5 官方 agent 工具箱也值得一起看

如果你不是在“从零手写一个 agent 产品”，而是在用 Claude Code、Codex、Cursor 这类 agent 帮你开发 Cloudflare 应用，那 `cloudflare/skills` 这个官方仓库很值得一看。

它的价值不在于再讲一遍文档，而在于把 Cloudflare 的平台知识整理成 agent 能直接加载的技能包。官方 README 里列得很清楚，这个仓库一方面提供 `cloudflare`、`agents-sdk`、`durable-objects`、`wrangler`、`workers-best-practices`、`web-perf` 这类上下文技能，另一方面也带了 Cloudflare 的 remote MCP servers，比如 `cloudflare-api`、`cloudflare-docs`、`cloudflare-bindings`、`cloudflare-builds` 和 `cloudflare-observability`。

对开发者来说，这意味着两件事：

| 你在做什么 | `cloudflare/skills` 帮你省什么 |
| --- | --- |
| 用 agent 写 Workers / Pages / Agents SDK | 少走 API 和产品边界的弯路 |
| 查 Cloudflare 文档 | 不用每次都手动翻完整文档站 |
| 调试绑定、构建和观测问题 | 可以直接走官方 MCP server 的入口 |
| 做 MCP server 或 AI agent | 有现成的 Cloudflare 官方技能和命令套路可参考 |

它还带了两个很实用的命令入口：一个偏 `build agent`，一个偏 `build MCP`。如果你的工作流本来就围绕 agent 开发，装上它通常比纯靠通用 coding agent 更顺。

更重要的是，这个仓库本身也说明了一件事：Cloudflare 已经不只是给人写应用，也开始认真给 agent 写“如何更准确地使用 Cloudflare”的说明层。

### 15.6 一个提醒

不要把 agent 的记忆当成系统真相。

Agent 的状态适合承载交互过程，不适合替代业务主库。真正重要的数据，还是应该落到你该落的地方，比如 D1、R2、外部数据库，或者更合适的系统里。  
还有一个常见坑，是把工具开放得太大。agent 一旦什么都能碰，出错的也会更多。工具面越小，系统越可控。

这也是我觉得 Cloudflare 这条路线最像样的地方。它不是单独卖一个“会聊天的壳”，而是把 agent 真正会碰到的状态、连接和流程问题，一起放进了平台里。

> 核心建议：Agents SDK 适合做“能持续工作的 agent”，`cloudflare/skills` 适合让开发 agent 更快理解 Cloudflare。前者是应用编排层，后者是开发辅助层，不要混成一个东西。
