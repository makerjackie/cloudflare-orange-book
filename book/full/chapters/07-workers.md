---
part: "Part 3: 开发者平台主线"
partEn: "Developer Platform Core"
number: "07"
title: "Workers，Cloudflare 的主运行时"
enTitle: "Workers, Cloudflare's Main Runtime"
summary: "讲清 Workers 为什么是 Cloudflare 的主轴：它负责请求时的计算和编排，也是后续很多产品真正落地的入口。"
sources:
  - label: Cloudflare Workers
    url: https://developers.cloudflare.com/workers/
  - label: Bindings
    url: https://developers.cloudflare.com/workers/runtime-apis/bindings/
  - label: Workers Observability
    url: https://developers.cloudflare.com/workers/observability/
  - label: Wrangler
    url: https://developers.cloudflare.com/workers/wrangler/
---

很多人第一次看 Workers，会把它理解成“边缘函数”。这句话不算错，但只说对了一半。更准确的说法是，Workers 是 Cloudflare 的主运行时：请求先到这里，判断先在这里做，后面的存储、协调、消息和 AI 能力，也大多从这里挂出去。

如果把 Cloudflare 看成一套平台，Workers 就是那根主轴。它不是单纯为了“写函数”存在，而是为了让请求时逻辑、边缘编排和产品绑定放在同一个地方。先把这一点看懂，后面读 R2、D1、Durable Objects、KV、Queues，都会顺很多。

### 主表

| 维度 | 说明 |
| --- | --- |
| 定位 | Cloudflare 的通用请求运行时。 |
| 最适合 | API 层、BFF、鉴权、重写、路由、轻量编排、把别的产品串起来。 |
| 不适合 | 长驻进程、重本地文件系统、把所有状态都塞进一个请求里。 |
| 常见组合 | Workers + Pages、Workers + R2、Workers + D1、Workers + Durable Objects、Workers + KV、Workers + Queues。 |
| 最容易误解 | 把它当成“边缘版 Node.js”，或者把它当成独立于平台的孤立函数服务。 |

### 它到底解决什么问题

Workers 解决的不是“能不能跑代码”这么简单，而是“请求来了以后，谁来把事情收口”。它适合做这些事：

- 接住外部请求。
- 在边缘做鉴权、重写、拼装和分流。
- 把文件、数据、状态、消息交给更合适的产品。
- 把原来厚重的应用服务器拆薄。

这也是它和传统服务器最大的区别。Workers 不是让你再搭一台机子，而是让你把每次请求当成一次短促、明确的计算。状态该放哪，就放哪，不要留在请求里硬撑。

### 什么时候该用，什么时候别用

| 该用 | 别用 |
| --- | --- |
| 你要做请求入口、API 层、轻量 BFF、鉴权、路由、缓存拼装。 | 你想把一个常驻服务器原封不动搬过来，继续按长连接和本地文件系统那套写。 |
| 你想把 Pages、R2、D1、DO、KV、Queues 串成一条业务流。 | 你想让 Workers 自己承担长期共享状态、复杂事务或大对象存储。 |
| 你要在离用户更近的位置做少量判断。 | 你的核心问题其实是数据库建模、文件管理或协作状态。 |

### 和相邻产品的关系

| 产品 | 关系 |
| --- | --- |
| Pages | 更偏发布和站点交付；Workers 更偏请求时逻辑。 |
| Static Assets | 是给 Worker 项目配的静态资源能力，不是另一个独立托管世界。 |
| R2 | 放文件，Workers 负责鉴权、签名、下载和转发。 |
| D1 | 放结构化数据，Workers 负责请求流转和读写编排。 |
| Durable Objects | 处理强一致协调和热状态，Workers 是入口。 |
| KV / Queues | 分别负责读多写少的数据和异步消息，通常都围着 Workers 转。 |

### 常见误解

- 误解一：Workers 就是“边缘版后端框架”。其实它更像平台里的运行时底座。
- 误解二：只要能写代码，就该把所有逻辑都塞进 Workers。其实很多逻辑应该去 D1、R2、DO、KV 或 Queues。
- 误解三：Workers 和 Pages 是两条互相替代的路。其实它们更多是发布路径和运行时边界不同。

### 边界在哪里

- Workers 负责计算，不负责长期存储。
- Workers 负责编排，不负责把每一类状态都硬做成一个容器。
- Workers 适合短促、明确的请求逻辑，不适合把应用服务器整套思路搬进来。

> 核心建议：先把 Workers 当成请求入口和业务编排层，再决定要不要接 D1、R2、DO、KV、Queues。不要反过来。
