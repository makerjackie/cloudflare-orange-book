---
part: "Part 3: 开发者平台主线"
partEn: "Developer Platform Core"
number: "07"
title: "Workers，Cloudflare 的主舞台"
enTitle: "Workers, Cloudflare's Main Stage"
summary: "把 Workers 当成 Cloudflare 开发主线来讲：它负责请求时的逻辑编排，也是后面很多产品真正跑起来的地方。"
sources:
  - label: Cloudflare Workers
    url: https://developers.cloudflare.com/workers/
  - label: Workers Observability
    url: https://developers.cloudflare.com/workers/observability/
  - label: Wrangler
    url: https://developers.cloudflare.com/workers/wrangler/
---

如果你只想记住一个 Cloudflare 的开发者产品，通常应该是 Workers。它不是“边缘版 Node.js”这么简单，而是 Cloudflare 全球网络上的运行时：你的请求进来，代码在靠近用户的地方跑完，能直接决定返回什么、拉什么数据、写什么状态。

很多人一开始会把 Workers 想成“用来写函数”的工具。这个理解不算错，但太小了。更准确的说法是，Workers 是 Cloudflare 这整套平台的主舞台。Pages、R2、D1、Durable Objects、KV、Queues，后面这些东西都能围着它转，因为真正发起请求、拼装响应、串起业务流的，常常就是它。

### 先看它适合接什么活

当你的应用开始有一点点“请求时逻辑”，Workers 就会变得顺手。比如要做鉴权、重写请求、按地区返回不同内容、给 API 加缓存层、做轻量 BFF，或者把前端和后端中间那层厚厚的应用服务器拆薄，Workers 都是很自然的落点。

它的好处不是“更高级”，而是“更少东西要你自己管”。你不需要自己运维一台常驻服务器，也不需要把部署链条拉得很长。很多原本得放在应用服务器里的事情，搬到 Workers 之后，只剩下几段明确的请求处理代码。

### 它和别的产品怎么配

Workers 不是孤立产品。它最常见的搭配方式，是把自己放在请求入口，然后把具体数据和状态交给别的专门组件。

静态页面可以交给 Pages 或 Static Assets，文件交给 R2，结构化数据交给 D1，强一致协调交给 Durable Objects。Workers 负责把这些碎片拼成一次完整响应。这样分工的好处是清楚：谁管文件、谁管数据、谁管状态，都不再混在一起。

### 什么时候该优先想 Workers

如果你现在做的是“一个站点，但不只是一个站点”，Workers 往往比传统后端更顺手。它适合把业务逻辑放到离流量更近的位置，也适合做一个很薄的控制层，把读写、路由、鉴权和缓存接起来。

这也是为什么读 Cloudflare 的开发者文档，最好先从 Workers 看起。它像一根主轴，先把它理解了，后面的产品就不容易散成目录。

### 别把它当成一台服务器

Workers 的边界也很重要。它不是让你把原来跑在 VPS 上的应用原封不动搬过去，然后继续按长连接、常驻进程、重型本地文件系统那套思路写。

更适合它的写法，是把每个请求当成一次短促、明确的计算，把持久状态交给专门的存储或协调层。你越早接受这个思路，后面和 R2、D1、Durable Objects 配合时就越省力。

很多人真正留在 Cloudflare，不是因为它“什么都能做”，而是因为 Workers 让很多原本笨重的应用，第一次变得像应用了，而不是像一堆服务器堆叠。
