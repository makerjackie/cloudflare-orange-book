---
part: "Part 2: 网络入口与安全底座"
partEn: Network and Security Foundation
number: "04"
title: DNS、Anycast、CDN 和 Cache，到底各管什么
enTitle: Network Primitives
summary: DNS、Anycast、CDN 和 Cache 是不同层；Cloudflare 的厉害之处，是把它们放到同一条入口链路里。
sources:
  - label: Cloudflare DNS
    url: https://developers.cloudflare.com/dns/
  - label: Cloudflare Network
    url: https://www.cloudflare.com/network/
  - label: Cloudflare Cache
    url: https://developers.cloudflare.com/cache/
  - label: Default cache behavior
    url: https://developers.cloudflare.com/cache/concepts/default-cache-behavior/
---

判断先放前面：DNS、Anycast、CDN 和 Cache 不是一个东西，只是 Cloudflare 把它们放进了同一条入口链路里。

| 层 | 负责什么 | 不是它负责什么 | 何时动它 |
| --- | --- | --- | --- |
| DNS | 把名字指向正确的位置 | 不是传输层，也不是缓存层 | 域名接入、切流、证书和记录管理。 |
| Anycast | 让入口从最近的边缘进来 | 不是内容分发策略 | 你想把用户先引到 Cloudflare 边缘时。 |
| CDN | 把内容分发到更近的位置 | 不是完整应用平台 | 你在做全球内容分发或静态资产加速时。 |
| Cache | 决定哪些响应先留在边缘 | 不是业务逻辑本身 | 你要减少回源、降低延迟、节省源站压力时。 |

### 先把四件事分开

最简单的理解方式，是把它们拆成四层。

- DNS 负责“名字指向谁”
- Anycast 负责“流量从哪里进来”
- CDN 负责“内容怎么分发得更近”
- Cache 负责“哪些响应可以先留在边缘”

这四层都和“快”有关，但快的方式不一样。DNS 只是解析，不等于传输。Anycast 让入口更靠近用户，但不等于内容已经在本地。CDN 是分发系统。Cache 则是具体存哪一份响应、存多久、什么时候回源。

### Cloudflare 不是只做其中一层

Cloudflare 的巧妙之处，在于它把这些层放在了一起。你改域名接入时，DNS、TLS、缓存、安全规则和边缘逻辑就已经开始串联了。

这比单独看每个名词更重要。很多团队的问题不是“不知道 CDN 是什么”，而是每一层都分散在不同地方，出了问题之后不知道该先看谁。Cloudflare 把入口收拢后，很多问题更容易定位。

### 适合谁

| 场景 | 先看哪一层 |
| --- | --- |
| 内容站 / 文档站 | 先看 DNS、CDN 和 Cache。 |
| 图片站 / 下载页 | 先看 Cache 的命中和回源路径。 |
| 产品官网 / 落地页 | 先看 DNS 接入和边缘入口。 |
| 全球可访问的产品页面 | 先看 Anycast 和 Cache 的组合。 |

### 它真正帮你省的是思考成本

你不需要每次都想“这是不是 DNS 的问题”“这是不是回源的问题”“这是不是缓存没命中”。如果你在 Cloudflare 里做过几次配置，慢慢就会知道：有些问题是解析，有些问题是入口，有些问题是缓存策略，有些问题其实是源站本身。

这也是为什么很多人把 Cloudflare 当成“网站先稳住”的第一站。它不是神奇地让所有东西变快，而是让你更容易把该快的部分放到离用户近的地方。

### 常见误解

别把“开了 Cloudflare”直接等于“网站自动加速成功”。如果回源很慢、页面太动态、缓存头没配好，或者你的内容本来就不能缓存，那你再怎么调入口也不会凭空变快。

也别把 Anycast 当成 CDN。Anycast 解决的是入口怎么落点，CDN 解决的是内容怎么分发；这两件事有关联，但不是一回事。

### 边界在哪里

如果你的响应高度个性化，或者每次请求都强依赖实时状态，那就别为了追求快而硬上缓存。缓存能救很多站点，也能把很多 bug 变得更隐蔽。

同样，如果你现在真正的问题是应用逻辑慢、数据库慢、接口设计太重，那先别急着怪网络。网络层能改善的是分发和入口，不会替你把业务本身重写一遍。

所以这章最值得记住的判断是：Cloudflare 不是把 DNS、Anycast、CDN、Cache 混成一个词，而是把它们放进同一个工作台里。你越懂每层在干什么，就越知道该在哪一层下手。

> 核心建议：网络层先分层理解，再谈优化。顺序错了，后面的加速很多时候只是表面工作。
