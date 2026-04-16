---
part: "Appendix"
partEn: Appendix
number: "A"
title: 速查表
enTitle: Quick Reference
summary: 把 Cloudflare 的学习顺序和产品边界压缩成几张表，方便读者按场景快速定位。
sources:
  - label: Cloudflare Workers
    url: https://developers.cloudflare.com/workers/
  - label: Cloudflare Pages
    url: https://developers.cloudflare.com/pages/
  - label: Cloudflare R2
    url: https://developers.cloudflare.com/r2/
  - label: Cloudflare D1
    url: https://developers.cloudflare.com/d1/
  - label: Cloudflare Durable Objects
    url: https://developers.cloudflare.com/durable-objects/
  - label: Cloudflare Workers AI
    url: https://developers.cloudflare.com/workers-ai/
  - label: Cloudflare China Network
    url: https://developers.cloudflare.com/china-network/
---

这份附录不是把所有产品再背一遍，而是把学习顺序压缩成几条路。Cloudflare 的坑，很多不是能力不够，而是学太散。

| 你的角色 | 先看什么 | 再看什么 | 不要先看什么 |
| --- | --- | --- | --- |
| 站长或内容型项目 | `01`、`02`、`03` | `07`、`08`、`17` | 不要先钻进 AI 和长流程 |
| 独立开发者或轻 SaaS | `02`、`03`、`07` | `09`、`10`、`17`、`18` | 不要先学一堆安全细节 |
| 实时协作或状态系统 | `10`、`11`、`12` | `15`、`19` | 不要把 DO 当数据库主库 |
| AI 应用开发者 | `13`、`14`、`15`、`16` | `11`、`19` | 不要先纠结具体模型名 |
| 面向中国大陆 | `20`、`21`、`22` | `18`、`19` | 不要先把全球网络直接照搬 |

### 最短学习路线

| 顺序 | 章节 | 你要拿到的判断 |
| --- | --- | --- |
| 1 | `Pages -> Workers` | 先知道入口和运行时怎么分 |
| 2 | `R2 / D1` | 先知道文件和关系数据怎么放 |
| 3 | `Durable Objects` | 先知道状态怎么串起来 |
| 4 | `Observability` | 先知道问题怎么查 |
| 5 | `China Network` | 先知道中国章节该怎么看 |

### 快速判断表

| 问题 | 应该先看谁 | 原因 |
| --- | --- | --- |
| 入口和发布怎么搭 | `Pages` / `Workers` | 先分清谁接请求，谁跑逻辑 |
| 文件和对象怎么存 | `R2` | 先把 blob 放对地方 |
| 关系数据怎么存 | `D1` | 先把 SQL 和查询边界弄清 |
| 热点状态怎么串行化 | `Durable Objects` | 先解决一致性和顺序 |
| 异步任务怎么卸载 | `Queues` | 先把慢任务从主请求里拿出去 |
| 长流程怎么持久跑 | `Workflows` | 先解决暂停、重试和恢复 |
| 推理、检索、控制怎么拆 | `Workers AI` / `Vectorize` / `AI Gateway` | 先把 AI 三层分开 |
| 入口机器流量怎么拦 | `Turnstile` | 先管好门口 |
| 浏览器自动化怎么做 | `Browser Run` | 先拿到真正的浏览器执行层 |
| 中国大陆怎么落地 | `China Network` / 社区优选路径 | 先分清官方路径和现实路径 |

### 最后给一个很短的建议

如果你只想用最少时间建立全局感，学习顺序可以记成一条线：

`Pages -> Workers -> R2/D1 -> Durable Objects -> Observability -> China Network`

这条线够短，也够实用。先顺着它走，后面再补产品细节，学习效率会高很多。
