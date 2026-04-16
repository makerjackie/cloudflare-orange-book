---
part: "Part 4: AI 与浏览器能力"
partEn: AI and Browser Capabilities
number: "15"
title: Agents SDK 与状态型 Agent 编排
enTitle: Agents SDK for Stateful Agent Orchestration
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

### 15.5 Cloudflare Skills 放在开发链的哪一层

`cloudflare/skills` 不是 Agents SDK 的运行时组成部分，而是 Cloudflare 官方为 coding agent 准备的知识层和工具入口。它解决的是“开发 agent 怎样更准确地理解并操作 Cloudflare”，不是“用户态 agent 怎样持久运行”。

| 组件 | 解决什么 | 适合谁 | 注意点 |
| --- | --- | --- | --- |
| `cloudflare/skills` 仓库 | 提供 Cloudflare 平台知识、命令套路和 remote MCP 入口 | 用 Claude Code、Codex、Cursor 这类 agent 开发 Cloudflare 应用的人 | 它是开发辅助层，不是部署时必须依赖的运行时组件 |
| `cloudflare` / `agents-sdk` / `durable-objects` / `wrangler` / `workers-best-practices` | 把产品边界、CLI 语义和生产实践压成可加载技能 | 需要少走文档弯路的团队 | 仍要以当前产品页、CLI 行为和账号能力为准 |
| `cloudflare-api` / `cloudflare-docs` / `cloudflare-observability` | 让 agent 直接查 API、文档和观测入口 | 想把查文档、排障、运维操作接进 agent 工作流的团队 | 这提升的是开发效率，不会自动替你设计系统边界 |

放在本章里看，它对应的是开发链里的“知识层”和“工具层”；Agents SDK 对应的则是应用里的“状态编排层”。两者经常一起出现，但职责不同。

### 15.6 状态与工具的边界

不要把 agent 的记忆当成系统真相。

Agent 状态适合承载交互过程，不适合替代业务主库。真正重要的数据，还是应该落到 D1、R2、外部数据库，或者更合适的系统里。工具权限也不该无上限扩张，越接近最小可用权限，系统越可控。

> 核心建议：Agents SDK 负责把状态型 agent 编排起来，`cloudflare/skills` 负责让开发链少走弯路。前者是应用运行层，后者是开发辅助层。
