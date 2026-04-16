# Cloudflare 官方调研笔记

调研日期：2026-04-17  
调研目标：为《Cloudflare 橙皮书》样章和 `mj-*` 成书技能建立一份可复用的 source map。

## 先记住的 5 条

1. Cloudflare 官方文档已经明确提醒 AI agent：优先抓 `index.md`、`llms.txt`、`llms-full.txt`，不要直接吞 HTML 页面。
2. 用官方口径看，Cloudflare 早就不是“CDN 公司”那么简单，而是网络、安全、开发者平台、AI 运行时放在一起的一整套平台。
3. 样章最适合先写 4 类内容：平台定位、开发者产品地图、为什么独立开发者会用、以及中国开发者现实路径。
4. 中国章节必须把“Cloudflare 全球网络默认体验”“官方 China Network”“社区优选节点”拆开写。
5. 只要提中国境内交付，就绕不过 ICP、Enterprise 订阅、JD Cloud 合作方边界，以及“不是所有产品都能原样落地到中国大陆”。

## 关键问题

1. Cloudflare 在 2026 年的产品定位到底是什么？
2. 哪几个产品足以构成开发者平台主线？
3. China Network 是什么，不是什么？
4. “优选节点 / 优选 IP”在书里应该怎样被准确描述？

## 结构化发现

### 平台定位

- Workers：官方描述是“在 Cloudflare 全球网络上构建、部署和扩展应用的 serverless 平台”，强调无基础设施管理。
- Pages：官方定位是“即时部署到 Cloudflare 全球网络的全栈应用”，同时可以挂 Pages Functions。
- R2：核心卖点是对象存储 + 避免典型云厂商的出口流量费用。
- D1：官方把它定义为托管、无服务器的 SQLite 语义数据库，强调适合很多个小数据库横向扩展。
- Durable Objects：是有状态应用和分布式系统的构件，适合聊天、多人协作、实时交互。
- Workers AI / Vectorize / Agents SDK：已经足够形成一条完整的 “AI inference + 向量库 + 状态化 agent” 路线。

### 中国章节

- 官方 China Network 是独立订阅，前提是 Enterprise 计划。
- China Network 由 Cloudflare 与京东云合作提供，在中国大陆节点上运行一组选定的产品能力。
- 官方文档明确要求：需要为每个要接入的 apex domain 准备有效 ICP 备案或许可证。
- China Network 不是“Cloudflare 全球网络自动在中国更快”的同义词。
- 官方可用产品是子集，不是全量产品镜像。

### 社区“优选节点 / 优选 IP”

- 这不是 Cloudflare 官方产品命名。
- 社区常见做法是对 Anycast 入口 IP 做延迟和下载速度筛选，例如 `XIU2/CloudflareSpeedTest`。
- 这类做法应该写成：社区阶段性优化策略，可能随着运营商、区域策略、Cloudflare 路由策略变化而失效。
- 不能把它写成合规方案，也不能把它写成 China Network 的替代品。

## 证据账本

| Claim | Source | Date | Tier | Confidence | Planned use |
|------|--------|------|------|------------|-------------|
| Workers 是 Cloudflare 全球网络上的 serverless 平台 | https://developers.cloudflare.com/workers/ | 2026-04-17 | 官方文档 | 高 | 第 1、3 章 |
| Pages 支持全栈部署并可搭配 Pages Functions | https://developers.cloudflare.com/pages/ | 2026-04-17 | 官方文档 | 高 | 第 2、3 章 |
| R2 的重要卖点是免典型出口流量费用 | https://developers.cloudflare.com/r2/ | 2026-04-17 | 官方文档 | 高 | 第 3 章 |
| D1 是 serverless、SQLite 语义、适合 many-small-databases | https://developers.cloudflare.com/d1/ | 2026-04-17 | 官方文档 | 高 | 第 3 章 |
| Durable Objects 适合状态协调、实时应用和 agent | https://developers.cloudflare.com/durable-objects/ | 2026-04-17 | 官方文档 | 高 | 第 3 章 |
| Workers AI 在 Cloudflare 全球网络上提供 serverless GPU inference | https://developers.cloudflare.com/workers-ai/ | 2026-04-17 | 官方文档 | 高 | 第 3 章 |
| Vectorize 是 Cloudflare 的分布式向量数据库 | https://developers.cloudflare.com/vectorize/ | 2026-04-17 | 官方文档 | 高 | 第 3 章 |
| Agents SDK 基于 Durable Objects，强调有状态 agent | https://developers.cloudflare.com/agents/ | 2026-04-17 | 官方文档 | 高 | 第 3 章 |
| China Network 是由 JD Cloud 运营的中国大陆网络包，且为单独订阅 | https://developers.cloudflare.com/china-network/ | 2026-04-17 | 官方文档 | 高 | 第 4 章 |
| 开通 China Network 需要 Enterprise、ICP、内容审核 | https://developers.cloudflare.com/china-network/get-started/ | 2026-04-17 | 官方文档 | 高 | 第 4 章 |
| China Network 只支持一部分产品，且有明确边界 | https://developers.cloudflare.com/china-network/reference/available-products/ | 2026-04-17 | 官方文档 | 高 | 第 4 章 |
| ICP 适用于在中国境内服务器或 CDN 上提供内容的网站 | https://developers.cloudflare.com/china-network/concepts/icp/ | 2026-04-17 | 官方文档 | 高 | 第 4 章 |
| 社区优选 IP 是对 Anycast 入口做阶段性测速筛选 | https://github.com/XIU2/CloudflareSpeedTest | 2026-04-17 | 社区工具 | 中 | 第 4 章 |

## 写作建议

- 第一章不要从产品清单开写，先从“很多人第一次接触 Cloudflare 就是改 NS 的那一刻”切入。
- 第二章要明确说出 Cloudflare 对独立开发者的吸引力，也要写出它不适合的场景。
- 第三章应该让读者知道“先学哪几个产品”，不要把平台讲成产品目录。
- 第四章必须温和但明确：China Network 是官方路径；优选节点是社区路径；两者不是同一件事。

## 待确认问题

- 中国网络相关官方材料里，哪些能力在 2026-04 的 available products 页面仍然没有开放。
- Cloudflare 全球网络城市数量和 solution brief 里的最新公开数字，适合在整本书什么位置出现。
