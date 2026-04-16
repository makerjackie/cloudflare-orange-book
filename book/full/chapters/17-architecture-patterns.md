---
part: "Part 5: 架构、成本与运维"
partEn: Architecture, Cost, and Operations
number: "17"
title: Cloudflare 上常见的 4 种应用拼法
enTitle: Four Common Application Shapes on Cloudflare
summary: 不要先问哪个产品最强，先看你的应用该怎么拼：静态前台、边缘 API、文件型应用，还是状态型系统。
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
  - label: Cloudflare Queues
    url: https://developers.cloudflare.com/queues/
  - label: Cloudflare Workflows
    url: https://developers.cloudflare.com/workflows/
---

很多人学 Cloudflare 的顺序是反的：先问“它有哪些产品”，再问“我该把什么放进去”。更顺的方式其实是先看应用形状。只要形状对了，产品拼法就顺；形状不对，单个产品再强也会被你用得很拧巴。

### 17.1 第一种拼法：站点先上，逻辑后补

这是最常见的起点。先把网站、文档站、活动页、博客或者控制台挂到 Pages 上，先让内容稳定发出去。等你需要表单、鉴权回调、Webhook、轻量 API 的时候，再慢慢接 Workers 或 Pages Functions。

这类拼法的好处是节奏很轻。你不用一开始就决定完整后端拓扑，也不用先把所有服务都拆开。很多独立开发者真正需要的，只是一个能快速上线、能加一点逻辑、能随时改的前台。

这也是 Cloudflare 最像“先让你动起来”的地方。它不是逼你先完成一套平台工程，而是允许你先把站上线，再补功能。

### 17.2 第二种拼法：边缘 API + 轻量数据

当你的产品从静态站变成真正的 Web 应用，最常见的下一步就是给前台补一个边缘 API。Workers 负责请求处理、路由、鉴权、聚合外部服务；D1 负责轻量关系数据；R2 负责文件和对象；有些场景再加一点 KV、Queues 或 Workflows。

这套拼法最适合“业务逻辑不重，但交互很多”的系统。比如内容后台、轻 SaaS、自动化工具、管理面板、带登录的产品主页。它的关键不在于把每一层都做得很厚，而在于把最常用的链路压短。

一个比较实用的判断是：如果你的应用大部分请求都只是读写少量状态，且每次请求都离用户很近，那么 Cloudflare 这套边缘 API 模式通常很好用。

### 17.3 第三种拼法：文件、静态站点和前台资源分开

很多系统不是“纯应用”，而是“内容 + 文件 + 少量逻辑”的混合体。这个时候最容易犯的错，是把所有东西都塞进同一个后端里。

更自然的做法是拆开：

- 页面和前端资源走 Pages。
- 图片、导出包、附件、视频切片这类对象走 R2。
- 真正需要执行的逻辑走 Workers。

这么拆的好处很直接。内容分发和对象存储各做各的事，缓存策略也更清楚。你不会因为想存一张图，就把数据库和文件服务绑成一团，也不会因为要做一次导出，就把主应用压成重量级后台。

Cloudflare 的好处，不是让你“什么都放边缘”，而是让你更容易把每一类东西放到更合适的层。

### 17.4 第四种拼法：状态和并发单独收口

一旦你的应用开始碰实时协作、聊天、抢占、计数、房间状态、排队和协调，普通无状态函数就开始不够用了。这个时候 Durable Objects 往往是最值得认真学的 Cloudflare 构件。

它最容易被误解成“另一种数据库”，其实不是。更准确地说，它是把某一类状态和并发收拢到一个可协调的地方。这样做的价值不只是存值，而是让同一份状态不要被很多边缘节点同时改来改去。

所以，聊天房间、协作白板、排队系统、实时计费锁、会话协调、某些 agent 状态，都是 DO 比较顺手的场景。它和 D1、R2 不是竞争关系，而是分工关系。

### 17.5 怎么把四种拼法选对

先不要问“我能不能把全部都放在 Cloudflare”。更有用的问题是：这是不是一个靠近入口、靠近分发、靠近状态协调的问题。

如果答案是“是”，那你通常可以从下面这条线开始：

1. 前台和内容先用 Pages。
2. 轻逻辑和接口用 Workers。
3. 文件和对象用 R2。
4. 轻关系数据用 D1。
5. 状态协调和并发控制交给 Durable Objects。

这条线并不复杂，复杂的是别把它们搅在一起。很多架构事故，不是因为产品不行，而是因为一开始就把“页面、文件、数据、状态、队列”全当成同一类东西处理了。

