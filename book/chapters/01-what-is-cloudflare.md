---
part: "Part 1: 认识 Cloudflare"
partEn: Meet Cloudflare
number: "01"
title: Cloudflare 是什么
enTitle: What Cloudflare Actually Is
summary: 很多人以为它只是 CDN。真用久了才发现，Cloudflare 真正稀缺的是把网络、安全、计算和数据收在了同一个控制平面里。
sources:
  - label: Cloudflare Workers
    url: https://developers.cloudflare.com/workers/
  - label: Cloudflare Pages
    url: https://developers.cloudflare.com/pages/
  - label: Cloudflare Network
    url: https://www.cloudflare.com/network/
---

很多人第一次接触 Cloudflare，不是因为 Workers，也不是因为 AI，而是因为要把一个域名接到公网。改 NS，点亮那朵橙色小云，网站先变得更稳一点，缓存命中高一点，乱七八糟的扫描少一点。很多团队和个人就是从这一刻开始，慢慢把更多东西留在 Cloudflare 上。

如果只把 Cloudflare 理解成 CDN 公司，其实已经慢了半拍。这个判断放在十年前问题不大，放到今天就不够用了。现在的 Cloudflare，更像一个把网络入口、安全能力、边缘计算、对象存储、轻量数据库和 AI 运行时捆在一起的平台。你可以只用其中一层，但它真正的吸引力，恰恰在于这些层能接在一起。

### 01.1 很多人从 DNS 进来，却停在了平台里

Cloudflare 的产品路径很有意思。它不是那种“先给你一个 runtime，再逼你补齐周边”的开发平台。它更像是反过来的：先用 DNS、CDN、SSL、WAF 这种离网站最近的基础能力把你留住，再把 Workers、Pages、R2、D1、Durable Objects 一点点递到你面前。

这个路径对开发者特别有效，因为迁移门槛很低。你本来只想托管一个静态站，后来发现 Pages 可以顺手挂上函数；你本来只想做边缘缓存，后来发现 Workers 已经能直接调绑定、调对象存储、调数据库；你本来只想挡流量，后来发现 Cloudflare 手里已经有了你的域名、证书、访问入口和一部分运行时。

### 01.2 真正的稀缺性，是“同一个控制平面”

Cloudflare 最值得写进橙皮书的，不是它单点上有多强，而是它把很多原本分散的层合并到了一个操作面里。站点接入、缓存规则、WAF、路由、Worker、对象存储、数据库、AI 推理，都可以在同一个 dashboard、同一套账号体系、同一套边缘入口下面工作。

这件事的价值，不在于“功能多”，而在于上下文没有断掉。传统云栈里，你很容易在 DNS、CDN、WAF、函数、对象存储和数据库之间来回跳。Cloudflare 的思路不是把所有产品都做到最厚，而是尽量让这些层的边界别那么割裂。

| 维度 | 传统拼装方案 | Cloudflare 的典型感受 |
|---|---|---|
| 域名与接入 | 域名托管、CDN、证书往往分开 | 接入入口集中 |
| 安全 | WAF、限流、Bot 往往是附加层 | 可以和入口配置一起看 |
| 计算 | 常在独立 FaaS 或容器平台 | Workers / Pages Functions 靠近流量入口 |
| 数据 | 需要额外接存储和数据库 | R2、D1、DO 可直接接入边缘应用 |

### 01.3 对中文开发者来说，它像什么

对中文开发者来说，Cloudflare 最像一种“基础设施压缩包”。你不用先成为某个云厂商的深度用户，才能享受到它的核心能力。很多人是从个人站、内容站、SaaS 登录页、文档站、API 反向代理开始，然后才慢慢用到 Workers、R2 甚至 Zero Trust。

但也别神化。Cloudflare 不是一朵什么都能装进去的万能云。它特别适合离流量入口很近、离 Web 很近、离全球分发很近的应用；一旦你进入重型事务数据库、非常复杂的 VPC 拓扑、超长后台任务、严格本地化合规这些区域，它就不一定是最顺手的那套。

这也是这本书的写法出发点。我们不打算把 Cloudflare 写成“全能平台宣传册”，而是先把它最有价值的地方说透：它在哪些问题上真的好用，为什么好用，代价又是什么。
