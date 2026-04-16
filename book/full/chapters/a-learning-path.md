---
part: "Appendix"
partEn: Appendix
number: "A"
title: 学习路径与产品对照表
enTitle: Learning Path and Product Map
summary: 把 Cloudflare 的学习顺序压缩成几条最实用的路线，方便读者按自己的场景往下走。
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

### 如果你是站长或内容型项目

先看 `01` 到 `03`，再看 `07`、`08`、`17`。你的目标不是先学全平台，而是先把接入、发布、缓存和前台逻辑跑顺。

### 如果你是独立开发者或轻 SaaS

先看 `02`、`03`、`07`、`09`、`10`、`17`、`18`。重点不是记产品名，而是知道 Pages、Workers、R2、D1 怎么拼成一条顺手的上线路径。

### 如果你做实时协作、聊天或状态协调

先看 `10`、`11`、`12`、`19`。这里最重要的是理解 Durable Objects 的角色，不要把它当数据库，也不要把异步链路写成同步硬扛。

### 如果你在做 AI 应用

先看 `13` 到 `16`，再回看 `11` 和 `19`。AI 应用不是只有推理，真正麻烦的是检索、状态、入口、观测和发布一起怎么收口。

### 如果你主要面向中国大陆

先看 `20` 到 `22`，再回到 `18` 和 `19`。先分清全球网络、官方 China Network 和社区优选路径，再谈具体架构，不然很容易把问题想岔。

### 最后给一个很短的建议

如果你只想用最少时间建立全局感，学习顺序可以记成一条线：

`Pages -> Workers -> R2/D1 -> Durable Objects -> Observability -> China Network`

这条线够短，也够实用。先顺着它走，后面再补产品细节，学习效率会高很多。

