# Cloudflare 橙皮书重写目录

目标：把整本书改成更像 OpenClaw 橙皮书的产品手册，而不是“排版过的长博客”。写法上强调四件事：

1. 每章先给判断，再解释机制。
2. 每章至少有一张主表，帮助读者一页扫完。
3. 每章都写“适合什么 / 不适合什么 / 容易误解什么”。
4. 中国章节必须拆成全球默认路径、官方 China Network、社区优选 IP 三条线。

## Part 1: 认识 Cloudflare

01 Cloudflare 到底是什么  
02 为什么很多开发者会一直留在 Cloudflare  
03 Cloudflare 的产品地图、产品关系和学习顺序

这一部分的目标不是定义名词，而是先让读者知道：

- Cloudflare 更像“网络与应用之间的操作台”，不是单一 CDN
- 它最强的地方是入口、分发、安全、边缘计算和数据层之间的上下文不断裂
- 读者后面应该按什么顺序学，而不是被几十个产品名带着跑

## Part 2: 网络入口与安全底座

04 DNS、Anycast、CDN 和 Cache，到底各管什么  
05 WAF、Rate Limiting、Bot Management，安全不是一层外挂  
06 Zero Trust、Tunnel、Access，Cloudflare 不只有公网入口

这一部分要承担“平台底座课”的作用：

- 先让读者看懂入口为什么重要
- 再解释安全为什么不是额外挂件
- 最后把公网入口和私有接入的两条线接起来

## Part 3: 开发者平台主线

07 Workers，Cloudflare 的主舞台  
08 Pages 和 Static Assets，站点到底该怎么发  
09 R2，把文件放到哪里最顺手  
10 D1，什么时候适合用这类轻量数据库  
11 Durable Objects，Cloudflare 最难也最值钱的原语  
12 KV、Queues、Workflows，把异步、配置和长流程补齐

这一部分必须写出产品关系，不是产品目录：

- Workers 是运行时
- Pages 是发布路径
- R2 / D1 / Durable Objects / KV 是不同形态的数据层
- Queues / Workflows 是异步与流程编排层

## Part 4: AI 与浏览器能力

13 Workers AI，Cloudflare 的推理层到底值不值得用  
14 Vectorize 和 AI Gateway，检索与模型入口怎么配  
15 Agents SDK，为什么 Cloudflare 现在也适合做 Agent  
16 Browser Run、Turnstile 这些“边缘上的实用工具”

这一部分的核心不是“AI 热门词汇”，而是清楚回答：

- 哪些能力是推理
- 哪些能力是入口控制
- 哪些能力是编排和长期状态
- 哪些能力只是很好用的基础设施胶水

## Part 5: 架构、成本与运维

17 Cloudflare 上常见的 4 种应用拼法  
18 成本、限额、冷启动焦虑和什么时候会撞墙  
19 观测、日志、权限与团队协作

这一部分要让读者真正做判断：

- 什么应用适合全放 Cloudflare
- 什么应用适合混合架构
- 什么地方会先撞墙
- 团队从个人项目走向多人协作时，要先补哪些治理能力

## Part 6: 中国开发者章节

20 中国开发者到底该怎样理解 Cloudflare  
21 China Network，官方路径解决的是什么  
22 社区优选节点 / 优选 IP，为什么能聊但不能神化

这一部分要把“国内能不能用”拆成三种完全不同的问题：

- 全球默认网络下的真实体验
- 官方 China Network 的产品边界与门槛
- 社区优选 IP / 优选节点的现实用途与误区

## Appendix

A 学习路径与产品选型速查表  
B 官方文档、索引页、FAQ 与持续跟进链接
