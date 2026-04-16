---
part: "Appendix"
partEn: Appendix
number: "B"
title: 官方链接索引
enTitle: Official Link Index
summary: 一份按主题整理的官方链接索引，方便读者继续查 Cloudflare 文档、产品页和少量社区工具。
sources:
  - label: Cloudflare Developers Home
    url: https://developers.cloudflare.com/
  - label: Cloudflare llms.txt
    url: https://developers.cloudflare.com/llms.txt
  - label: Cloudflare llms-full.txt
    url: https://developers.cloudflare.com/llms-full.txt
  - label: Cloudflare Changelog
    url: https://developers.cloudflare.com/changelog/
  - label: Cloudflare China Network
    url: https://developers.cloudflare.com/china-network/
  - label: Cloudflare Skills
    url: https://github.com/cloudflare/skills
  - label: XIU2/CloudflareSpeedTest
    url: https://github.com/XIU2/CloudflareSpeedTest
---

下面只保留长期最值得回看的官方入口和少量社区工具。

### 先看入口

| 入口 | 适合做什么 |
| --- | --- |
| `Developers Home` | 从官方站点继续跳到各产品页 |
| `llms.txt` | 先抓索引，不要一上来陷入 HTML 细节 |
| `llms-full.txt` | 需要更完整的官方文本时再看 |
| `Changelog` | 追踪变化、版本和边界调整 |

### 按主题看

| 主题 | 官方链接 |
| --- | --- |
| 计算与应用 | Workers, Pages, Static Assets |
| 数据与状态 | R2, D1, Durable Objects, KV, Queues, Workflows |
| AI | Workers AI, Vectorize, AI Gateway, Agents SDK |
| 浏览器与入口 | Browser Run, Turnstile |
| 网络与安全 | DNS, Cache, WAF, Cloudflare One, Tunnel, Access |
| 中国 | China Network, Available Products, FAQ, ICP, Get Started |

### 长期回看的官方页

| 页面 | 为什么值得长期留着 |
| --- | --- |
| `Choosing a data or storage product` | 选型时最省时间 |
| `Security features interoperability` | 安全能力之间的关系最容易看漏 |
| `Available products and features` | 中国章节的边界一定要看它 |
| `ICP` | 中国落地时不能绕过去 |
| `Browser Run limits` | 浏览器自动化前先看限制 |
| `Vectorize limits` | 向量产品先看上限 |
| `D1 limits` | SQL 数据库先看容量和约束 |
| `Workers AI pricing` | AI 成本判断先看计费方式 |

### Agent 开发入口

| 入口 | 值得看什么 |
| --- | --- |
| `cloudflare/skills` | Cloudflare 官方 agent skills 仓库，适合 Claude Code、Codex、Cursor 这类 agent 工作流 |
| `cloudflare` skill | 平台总览型技能，适合快速判断产品边界 |
| `agents-sdk` skill | 做状态型 agent 时先看它 |
| `durable-objects` / `wrangler` / `workers-best-practices` | 分别对应状态、部署和生产实践 |
| `cloudflare-api` / `cloudflare-docs` / `cloudflare-observability` | Cloudflare 官方 remote MCP server 入口 |

### 少量社区参考

| 工具 | 该怎么用 |
| --- | --- |
| `CloudflareSpeedTest` | 用来理解“优选 IP”在现实里怎么被使用，但不要把它写成官方方案 |

### 资料使用顺序

| 资料类型 | 回答什么 |
| --- | --- |
| 官方文档和产品页 | 产品定义、计费方式、限制、上线步骤 |
| 社区工具和经验 | 现实里的体感、测试方法和问题排查线索 |
